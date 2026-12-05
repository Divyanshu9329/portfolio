"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { themeOptions, themeStorageKey, type Theme } from "@/lib/theme";

const themeChangeEvent = "portfolio-theme-change";

function subscribe(onChange: () => void) {
  function syncStorage(event: StorageEvent) {
    if (event.storageArea !== localStorage || (event.key !== themeStorageKey && event.key !== null)) return;

    const value = event.newValue;
    if (value === "light" || value === "dark") {
      document.documentElement.dataset.theme = value;
    } else {
      delete document.documentElement.dataset.theme;
    }
    onChange();
  }

  window.addEventListener(themeChangeEvent, onChange);
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener(themeChangeEvent, onChange);
    window.removeEventListener("storage", syncStorage);
  };
}

function getTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "light" || value === "dark" ? value : "system";
}

function getServerTheme(): Theme {
  return "system";
}

function setTheme(theme: Theme) {
  if (theme === "system") {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = theme;
  }

  try {
    if (theme === "system") {
      localStorage.removeItem(themeStorageKey);
    } else {
      localStorage.setItem(themeStorageKey, theme);
    }
  } catch {
    // The in-page selection still works without persistence.
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

export function ThemeSelect() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const Icon = { system: Monitor, light: Sun, dark: Moon }[theme];

  return (
    <label className="theme-control">
      <span className="sr-only">Colour theme</span>
      <Icon size={16} aria-hidden="true" />
      <select value={theme} onChange={(event) => setTheme(event.target.value as Theme)}>
        {themeOptions.map((option) => (
          <option key={option} value={option}>
            {option[0].toUpperCase() + option.slice(1)}
          </option>
        ))}
      </select>
    </label>
  );
}
