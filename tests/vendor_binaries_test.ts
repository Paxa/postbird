import { describe, it, expect } from "bun:test";
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";

const ROOT = path.resolve(__dirname, "..");
const DARWIN_DIR = path.join(ROOT, "vendor", "darwin");
const WIN32_DIR = path.join(ROOT, "vendor", "win32");

const WINDOWS_SYSTEM_DLLS = new Set([
  "advapi32.dll",
  "bcrypt.dll",
  "crypt32.dll",
  "kernel32.dll",
  "msvcp140.dll",
  "ntdll.dll",
  "ole32.dll",
  "rpcrt4.dll",
  "secur32.dll",
  "shell32.dll",
  "shlwapi.dll",
  "ucrtbase.dll",
  "user32.dll",
  "vcruntime140.dll",
  "vcruntime140_1.dll",
  "wldap32.dll",
  "ws2_32.dll",
]);

function isWindowsSystemDll(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    WINDOWS_SYSTEM_DLLS.has(lower) ||
    lower.startsWith("api-ms-win-crt-") ||
    lower.startsWith("api-ms-win-core-")
  );
}

function parsePeImports(filePath: string): { isPe64: boolean; imports: string[] } {
  const buf = fs.readFileSync(filePath);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

  // MZ header -> PE header offset
  expect(buf[0]).toBe(0x4d); // 'M'
  expect(buf[1]).toBe(0x5a); // 'Z'
  const peOffset = view.getUint32(0x3c, true);
  expect(buf.subarray(peOffset, peOffset + 4).toString("ascii")).toBe("PE\0\0");

  const numSections = view.getUint16(peOffset + 6, true);
  const optHeaderSize = view.getUint16(peOffset + 20, true);
  const optOffset = peOffset + 24;
  const magic = view.getUint16(optOffset, true);
  const isPe64 = magic === 0x20b;

  const dataDirOffset = optOffset + (isPe64 ? 112 : 96);
  const importRva = view.getUint32(dataDirOffset + 8, true);

  const sectionOffset = optOffset + optHeaderSize;
  const sections: Array<{ va: number; size: number; rawOffset: number }> = [];
  for (let i = 0; i < numSections; i++) {
    const s = sectionOffset + i * 40;
    const virtualSize = view.getUint32(s + 8, true);
    const virtualAddress = view.getUint32(s + 12, true);
    const rawSize = view.getUint32(s + 16, true);
    const rawOffset = view.getUint32(s + 20, true);
    sections.push({
      va: virtualAddress,
      size: Math.max(virtualSize, rawSize),
      rawOffset,
    });
  }

  const rvaToOffset = (rva: number): number => {
    for (const sec of sections) {
      if (rva >= sec.va && rva < sec.va + sec.size) {
        return sec.rawOffset + (rva - sec.va);
      }
    }
    throw new Error(`Could not resolve RVA 0x${rva.toString(16)} in ${path.basename(filePath)}`);
  };

  const imports: string[] = [];
  if (importRva !== 0) {
    let off = rvaToOffset(importRva);
    while (off + 20 <= buf.length) {
      const nameRva = view.getUint32(off + 12, true);
      const firstThunk = view.getUint32(off + 16, true);
      if (nameRva === 0 && firstThunk === 0) break;

      const nameOff = rvaToOffset(nameRva);
      let end = nameOff;
      while (end < buf.length && buf[end] !== 0) end++;
      imports.push(buf.subarray(nameOff, end).toString("ascii"));
      off += 20;
    }
  }

  return { isPe64, imports };
}

describe("Bundled PostgreSQL 19 vendor binaries", () => {
  describe("macOS (vendor/darwin)", () => {
    const darwinFiles = fs.readdirSync(DARWIN_DIR).filter((f) => !f.startsWith("."));
    const darwinDylibs = darwinFiles.filter((f) => f.endsWith(".dylib"));

    it("contains pg_dump, psql, and libpq.5.dylib", () => {
      expect(fs.existsSync(path.join(DARWIN_DIR, "pg_dump"))).toBe(true);
      expect(fs.existsSync(path.join(DARWIN_DIR, "psql"))).toBe(true);
      expect(fs.existsSync(path.join(DARWIN_DIR, "libpq.5.dylib"))).toBe(true);
    });

    if (process.platform === "darwin") {
      it("ships universal (x86_64 + arm64) binaries and dylibs", () => {
        for (const file of darwinFiles) {
          const res = spawnSync("lipo", ["-archs", path.join(DARWIN_DIR, file)], { encoding: "utf8" });
          expect(res.status).toBe(0);
          const archs = res.stdout.trim().split(/\s+/);
          expect(archs).toContain("x86_64");
          expect(archs).toContain("arm64");
        }
      });

      it("uses @loader_path for every non-system dylib dependency and install name", () => {
        for (const dylib of darwinDylibs) {
          const idRes = spawnSync("otool", ["-D", path.join(DARWIN_DIR, dylib)], { encoding: "utf8" });
          expect(idRes.status).toBe(0);
          const idLines = idRes.stdout.trim().split("\n").map((l) => l.trim()).filter(Boolean);
          const installName = idLines[idLines.length - 1];
          expect(installName).toBe(`@loader_path/${dylib}`);
        }

        for (const file of darwinFiles) {
          const res = spawnSync("otool", ["-L", path.join(DARWIN_DIR, file)], { encoding: "utf8" });
          expect(res.status).toBe(0);
          const lines = res.stdout.split("\n").filter((l) => l.startsWith("\t"));
          expect(lines.length).toBeGreaterThan(0);

          for (const line of lines) {
            const dep = line.trim().split(" (")[0];
            if (dep.startsWith("/usr/lib/") || dep.startsWith("/System/Library/")) {
              continue;
            }
            expect(dep.startsWith("@loader_path/")).toBe(true);
            const depName = dep.slice("@loader_path/".length);
            expect(depName.includes("/")).toBe(false);
            expect(fs.existsSync(path.join(DARWIN_DIR, depName))).toBe(true);
          }
        }
      });

      it("executes bundled pg_dump and psql without external library paths", () => {
        const cleanEnv = { ...process.env, DYLD_LIBRARY_PATH: "", DYLD_FALLBACK_LIBRARY_PATH: "" };

        const dumpRes = spawnSync(path.join(DARWIN_DIR, "pg_dump"), ["--version"], {
          encoding: "utf8",
          env: cleanEnv,
        });
        expect(dumpRes.status).toBe(0);
        expect(dumpRes.stdout).toMatch(/^pg_dump \(PostgreSQL\) 19\./);

        const psqlRes = spawnSync(path.join(DARWIN_DIR, "psql"), ["--version"], {
          encoding: "utf8",
          env: cleanEnv,
        });
        expect(psqlRes.status).toBe(0);
        expect(psqlRes.stdout).toMatch(/^psql \(PostgreSQL\) 19\./);
      });
    }
  });

  describe("Windows (vendor/win32)", () => {
    const winFiles = fs.readdirSync(WIN32_DIR).filter((f) => !f.startsWith("."));
    const winFileSet = new Set(winFiles.map((f) => f.toLowerCase()));

    it("contains 64-bit PE pg_dump.exe, psql.exe, and all non-system DLL dependencies", () => {
      expect(winFileSet.has("pg_dump.exe")).toBe(true);
      expect(winFileSet.has("psql.exe")).toBe(true);
      expect(winFileSet.has("libpq.dll")).toBe(true);

      const missing: string[] = [];
      for (const file of winFiles) {
        if (!file.endsWith(".exe") && !file.endsWith(".dll")) continue;
        const { isPe64, imports } = parsePeImports(path.join(WIN32_DIR, file));
        expect(isPe64).toBe(true);

        for (const dep of imports) {
          if (isWindowsSystemDll(dep)) continue;
          if (!winFileSet.has(dep.toLowerCase())) {
            missing.push(`${file} -> ${dep}`);
          }
        }
      }

      expect(missing).toEqual([]);
    });

    if (process.platform === "win32") {
      it("executes bundled pg_dump.exe and psql.exe", () => {
        const dumpRes = spawnSync(path.join(WIN32_DIR, "pg_dump.exe"), ["--version"], {
          encoding: "utf8",
        });
        expect(dumpRes.status).toBe(0);
        expect(dumpRes.stdout).toMatch(/^pg_dump \(PostgreSQL\) 19\./);

        const psqlRes = spawnSync(path.join(WIN32_DIR, "psql.exe"), ["--version"], {
          encoding: "utf8",
        });
        expect(psqlRes.status).toBe(0);
        expect(psqlRes.stdout).toMatch(/^psql \(PostgreSQL\) 19\./);
      });
    }
  });
});
