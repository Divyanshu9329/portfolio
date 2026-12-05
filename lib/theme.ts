export const themeStorageKey = "portfolio-theme";

export const themeOptions = ["system", "light", "dark"] as const;
export type Theme = (typeof themeOptions)[number];

export const themeInitializer = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // System colours remain available when storage is inaccessible.
  }
`;
