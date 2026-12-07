import { describe, it, expect, beforeEach, afterEach } from "bun:test";
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getSystemTheme,
  getThemePreference,
  initTheme,
  isDarkMode,
  onThemeChange,
  resolveTheme,
  setThemePreference,
  type ResolvedTheme,
} from "../lib/theme";

function createFakeDom(initialMatches: boolean) {
  let matches = initialMatches;
  const mediaListeners = new Set<() => void>();
  const storageListeners = new Set<(event: any) => void>();
  const store = new Map<string, string>();
  const classSet = new Set<string>();

  const fakeWindow: any = {
    matchMedia: () => ({
      get matches() {
        return matches;
      },
      addEventListener: (_event: string, fn: () => void) => mediaListeners.add(fn),
      removeEventListener: (_event: string, fn: () => void) => mediaListeners.delete(fn),
    }),
    localStorage: {
      getItem: (key: string) => (store.has(key) ? store.get(key)! : null),
      setItem: (key: string, value: string) => store.set(key, String(value)),
      removeItem: (key: string) => store.delete(key),
    },
    addEventListener: (event: string, fn: (e: any) => void) => {
      if (event === "storage") storageListeners.add(fn);
    },
    removeEventListener: (event: string, fn: (e: any) => void) => {
      if (event === "storage") storageListeners.delete(fn);
    },
  };

  const fakeDocument: any = {
    body: {
      classList: {
        contains: (cls: string) => classSet.has(cls),
        toggle: (cls: string, force?: boolean) => {
          if (force === undefined) {
            if (classSet.has(cls)) classSet.delete(cls);
            else classSet.add(cls);
          } else if (force) {
            classSet.add(cls);
          } else {
            classSet.delete(cls);
          }
          return classSet.has(cls);
        },
      },
    },
    documentElement: {
      dataset: {} as Record<string, string>,
      style: { colorScheme: "" },
    },
  };

  return {
    fakeWindow,
    fakeDocument,
    setSystemDark(next: boolean) {
      matches = next;
      mediaListeners.forEach((fn) => fn());
    },
    emitStorage(key: string | null) {
      storageListeners.forEach((fn) => fn({ key }));
    },
  };
}

describe("lib/theme", () => {
  let prevWindow: any;
  let prevDocument: any;

  beforeEach(() => {
    prevWindow = (globalThis as any).window;
    prevDocument = (globalThis as any).document;
  });

  afterEach(() => {
    if (prevWindow === undefined) delete (globalThis as any).window;
    else (globalThis as any).window = prevWindow;

    if (prevDocument === undefined) delete (globalThis as any).document;
    else (globalThis as any).document = prevDocument;
  });

  it("detects system theme via matchMedia and applies dark-mode class and dataset", () => {
    const env = createFakeDom(true);
    (globalThis as any).window = env.fakeWindow;
    (globalThis as any).document = env.fakeDocument;

    expect(getSystemTheme()).toBe("dark");
    expect(getThemePreference()).toBe("system");
    expect(resolveTheme()).toBe("dark");
    expect(isDarkMode()).toBe(true);

    const applied = applyTheme();
    expect(applied).toBe("dark");
    expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(true);
    expect(env.fakeDocument.documentElement.dataset.theme).toBe("dark");
    expect(env.fakeDocument.documentElement.style.colorScheme).toBe("dark");
  });

  it("supports explicit light/dark overrides persisted in localStorage", () => {
    const env = createFakeDom(true);
    (globalThis as any).window = env.fakeWindow;
    (globalThis as any).document = env.fakeDocument;

    setThemePreference("light");
    expect(getThemePreference()).toBe("light");
    expect(env.fakeWindow.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(false);
    expect(env.fakeDocument.documentElement.dataset.theme).toBe("light");

    setThemePreference("system");
    expect(getThemePreference()).toBe("system");
    expect(env.fakeWindow.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(true);
  });

  it("reacts to OS theme changes only when preference is system and notifies listeners", () => {
    const env = createFakeDom(false);
    (globalThis as any).window = env.fakeWindow;
    (globalThis as any).document = env.fakeDocument;

    const seen: ResolvedTheme[] = [];
    const offListener = onThemeChange((theme) => seen.push(theme));
    const cleanup = initTheme();

    try {
      expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(false);

      env.setSystemDark(true);
      expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(true);
      expect(seen[seen.length - 1]).toBe("dark");

      // Explicit light override ignores OS change
      setThemePreference("light");
      expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(false);
      env.setSystemDark(false);
      env.setSystemDark(true);
      expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(false);

      // Syncs across tabs via storage event
      env.fakeWindow.localStorage.setItem(THEME_STORAGE_KEY, "dark");
      env.emitStorage(THEME_STORAGE_KEY);
      expect(env.fakeDocument.body.classList.contains("dark-mode")).toBe(true);
    } finally {
      cleanup();
      offListener();
    }
  });
});
