import { useState, useEffect, useCallback } from "react";

interface Settings {
  fontSize: number;
  darkMode: boolean;
  autoScrollSpeed: number;
}

const SETTINGS_KEY = "amharic-gospel-settings";
const defaults: Settings = { fontSize: 20, darkMode: false, autoScrollSpeed: 1 };

function load(): Settings {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
  } catch {
    return defaults;
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(load);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    document.documentElement.classList.toggle("dark", settings.darkMode);
  }, [settings]);

  const update = useCallback((partial: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  return { settings, update };
}
