export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "postbird.theme";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

type ThemeListener = (theme: ResolvedTheme) => void;

const listeners = new Set<ThemeListener>();
let lastAppliedTheme: ResolvedTheme | null = null;

function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

export function getSystemTheme(): ResolvedTheme {
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    try {
      return window.matchMedia(DARK_MEDIA_QUERY).matches ? "dark" : "light";
    } catch {
      return "light";
    }
  }
  return "light";
}

export function getThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage?.getItem(THEME_STORAGE_KEY);
    if (isThemePreference(stored)) return stored;
  } catch {
    // Ignore storage access errors (e.g. restricted webview or private browsing)
  }
  return "system";
}

export function resolveTheme(preference: ThemePreference = getThemePreference()): ResolvedTheme {
  if (preference === "light" || preference === "dark") {
    return preference;
  }
  return getSystemTheme();
}

export function isDarkMode(): boolean {
  return resolveTheme() === "dark";
}

function notifyListeners(theme: ResolvedTheme): void {
  listeners.forEach((listener) => {
    try {
      listener(theme);
    } catch (err) {
      console.error("[Theme] Listener error:", err);
    }
  });
}

export function applyTheme(theme: ResolvedTheme = resolveTheme()): ResolvedTheme {
  if (typeof document !== "undefined") {
    if (document.body) {
      document.body.classList.toggle("dark-mode", theme === "dark");
    }
    if (document.documentElement) {
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    }
  }

  if (lastAppliedTheme !== theme) {
    lastAppliedTheme = theme;
    notifyListeners(theme);
  }

  return theme;
}

export function setThemePreference(preference: ThemePreference): ResolvedTheme {
  if (typeof window !== "undefined") {
    try {
      if (preference === "system") {
        window.localStorage?.removeItem(THEME_STORAGE_KEY);
      } else {
        window.localStorage?.setItem(THEME_STORAGE_KEY, preference);
      }
    } catch {
      // Ignore storage write errors
    }
  }
  return applyTheme(resolveTheme(preference));
}

export function onThemeChange(listener: ThemeListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function initTheme(): () => void {
  applyTheme();

  const cleanups: Array<() => void> = [];

  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    try {
      const mql = window.matchMedia(DARK_MEDIA_QUERY);
      const handleMediaChange = () => {
        if (getThemePreference() === "system") {
          applyTheme(mql.matches ? "dark" : "light");
        }
      };

      if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", handleMediaChange);
        cleanups.push(() => mql.removeEventListener("change", handleMediaChange));
      } else if (typeof (mql as any).addListener === "function") {
        (mql as any).addListener(handleMediaChange);
        cleanups.push(() => (mql as any).removeListener(handleMediaChange));
      }
    } catch {
      // Ignore matchMedia errors
    }
  }

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === THEME_STORAGE_KEY) {
        applyTheme();
      }
    };
    window.addEventListener("storage", handleStorage);
    cleanups.push(() => window.removeEventListener("storage", handleStorage));
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
