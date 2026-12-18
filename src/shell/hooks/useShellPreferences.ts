import { useEffect, useState } from "react";

export type ShellTheme = "dark" | "light";
export type ShellDensity = "comfortable" | "compact";

export interface ShellPreferences {
  theme: ShellTheme;
  density: ShellDensity;
  sidebarVisible: boolean;
  inspectorVisible: boolean;
}

const STORAGE_KEY = "life-is-strange.shell-preferences.v1";

const DEFAULT_PREFERENCES: ShellPreferences = {
  theme: "dark",
  density: "comfortable",
  sidebarVisible: true,
  inspectorVisible: true,
};

function readPreferences(): ShellPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;

    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object") return DEFAULT_PREFERENCES;

    const stored = value as Partial<ShellPreferences>;
    return {
      theme: stored.theme === "light" ? "light" : "dark",
      density: stored.density === "compact" ? "compact" : "comfortable",
      sidebarVisible: typeof stored.sidebarVisible === "boolean" ? stored.sidebarVisible : true,
      inspectorVisible: typeof stored.inspectorVisible === "boolean" ? stored.inspectorVisible : true,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function useShellPreferences() {
  const [preferences, setPreferences] = useState<ShellPreferences>(readPreferences);

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.theme;
    document.documentElement.dataset.density = preferences.density;

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // The Shell remains usable when browser storage is unavailable.
    }
  }, [preferences]);

  return {
    ...preferences,
    updatePreferences: (patch: Partial<ShellPreferences>) =>
      setPreferences((current) => ({ ...current, ...patch })),
  };
}
