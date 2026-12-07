// Usage: bun scripts/appstore/capture_screenshots.ts
// Requires local PostgreSQL seeded with scripts/appstore/seed_demo_db.sql and Screen Recording permission.
import { mkdirSync } from "fs";
import { join } from "path";

const root = join(import.meta.dir, "..", "..");
const theme = process.env.POSTBIRD_SCREENSHOT_THEME || "";
const defaultSubdir = theme === "dark" ? "captures-dark" : "captures";
const outDir = process.env.POSTBIRD_SCREENSHOT_OUT || join(root, "build", "appstore", "screenshots", defaultSubdir);
mkdirSync(outDir, { recursive: true });

const sh = async (cmd: string[]) => {
  const p = Bun.spawn(cmd, { stdout: "pipe", stderr: "pipe", cwd: root });
  const out = (await new Response(p.stdout).text()).trim();
  await p.exited;
  return { code: p.exitCode, out };
};

async function getDarkMode(): Promise<boolean | null> {
  if (process.platform !== "darwin") return null;
  const { code, out } = await sh([
    "osascript",
    "-e",
    'tell application "System Events" to tell appearance preferences to get dark mode',
  ]);
  if (code !== 0) return null;
  return out === "true";
}

async function setDarkMode(enabled: boolean): Promise<void> {
  if (process.platform !== "darwin") return;
  await sh([
    "osascript",
    "-e",
    `tell application "System Events" to tell appearance preferences to set dark mode to ${enabled ? "true" : "false"}`,
  ]);
}

const originalDark = theme === "dark" || theme === "light" ? await getDarkMode() : null;
const desiredDark = theme === "dark" ? true : theme === "light" ? false : null;
let restored = false;
async function restoreAppearance() {
  if (restored) return;
  restored = true;
  if (originalDark !== null && desiredDark !== null && originalDark !== desiredDark) {
    await setDarkMode(originalDark);
  }
}

if (desiredDark !== null && originalDark !== null && originalDark !== desiredDark) {
  await setDarkMode(desiredDark);
  await Bun.sleep(600);
}

process.on("SIGINT", async () => {
  await restoreAppearance();
  process.exit(130);
});
process.on("SIGTERM", async () => {
  await restoreAppearance();
  process.exit(143);
});

async function descendants(pid: number): Promise<number[]> {
  const { out } = await sh(["pgrep", "-P", String(pid)]);
  const kids = out.split("\n").filter(Boolean).map(Number);
  const nested = await Promise.all(kids.map(descendants));
  return [pid, ...nested.flat()];
}

async function windowId(rootPid: number): Promise<string | null> {
  const named = (await sh(["pgrep", "-f", "Postbird-dev\\.app"])).out.split("\n").filter(Boolean).map(Number);
  const pids = [...new Set([...(await descendants(rootPid)), ...named])];
  const { code, out } = await sh(["swift", join(root, "scripts", "appstore", "window_id.swift"), ...pids.map(String)]);
  return code === 0 && out ? out : null;
}

const app = Bun.spawn(["bunx", "electrobun", "run"], {
  cwd: root,
  env: { ...process.env, POSTBIRD_SCREENSHOT_TOUR: "true" },
  stdout: "pipe",
  stderr: "inherit",
});

let failed = false;
const decoder = new TextDecoder();
let buffer = "";
for await (const chunk of app.stdout) {
  buffer += decoder.decode(chunk);
  let nl;
  while ((nl = buffer.indexOf("\n")) >= 0) {
    const line = buffer.slice(0, nl);
    buffer = buffer.slice(nl + 1);
    if (process.env.TOUR_VERBOSE || line.includes("[screenshot]") || line.includes("Error")) console.log(line);
    const m = line.match(/\[screenshot\] (ready (\S+)|done|failed)/);
    if (!m) continue;
    if (m[1] === "done") { app.kill(); await restoreAppearance(); process.exit(failed ? 1 : 0); }
    if (m[1] === "failed") { app.kill(); await restoreAppearance(); process.exit(1); }
    const slug = m[2];
    const id = await windowId(app.pid);
    if (!id) { console.error(`no window found for ${slug}`); failed = true; continue; }
    const file = join(outDir, `${slug}.png`);
    const r = await sh(["screencapture", "-o", "-l", id, file]);
    console.log(r.code === 0 ? `captured ${slug} (window ${id})` : `screencapture failed for ${slug}`);
  }
}
await app.exited;
await restoreAppearance();
process.exit(failed ? 1 : 0);
