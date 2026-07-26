import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "mga-theme";
const ALIASES = {
  editorial: "editorial",
  b: "editorial",
  light: "editorial",
  press: "editorial",
  neon: "neon",
  a: "neon",
  dark: "neon",
};

export const THEMES = ["editorial", "neon"];

function resolveInitialTheme() {
  try {
    const q = new URLSearchParams(window.location.search).get("theme");
    if (q && ALIASES[q.toLowerCase()]) return ALIASES[q.toLowerCase()];
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && ALIASES[stored]) return ALIASES[stored];
  } catch (e) {
    /* ignore */
  }
  return "editorial";
}

/* apply immediately at module load so there is no flash of the wrong theme */
const BOOT_THEME = typeof window !== "undefined" ? resolveInitialTheme() : "editorial";
if (typeof document !== "undefined") {
  document.documentElement.dataset.theme = BOOT_THEME;
}

const ThemeContext = createContext({ theme: "editorial", toggleTheme: () => {}, setTheme: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(BOOT_THEME);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === "editorial" ? "light" : "dark";
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* ignore */
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "editorial" ? "neon" : "editorial"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
