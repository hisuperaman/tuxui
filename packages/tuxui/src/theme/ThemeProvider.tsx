import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export interface ThemeContextValue {
  /** The stored preference. */
  theme: Theme;
  /** What is actually applied — "system" resolved to light or dark. */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  /** Flip between light and dark. */
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export interface ThemeProviderProps {
  children: React.ReactNode;
  /** Theme used when nothing is stored. @default "system" */
  defaultTheme?: Theme;
  /** localStorage key. @default "tuxui-theme" */
  storageKey?: string;
  /** How the theme is applied to <html>. @default "class" */
  attribute?: "class" | "data-theme";
}

const MEDIA = "(prefers-color-scheme: dark)";

function readStored(key: string, fallback: Theme): Theme {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" || value === "system" ? value : fallback;
  } catch {
    return fallback;
  }
}

function systemTheme(): ResolvedTheme {
  return typeof window !== "undefined" && window.matchMedia(MEDIA).matches ? "dark" : "light";
}

/**
 * Enables light/dark mode. Persists the choice and follows the OS when set to "system".
 *
 * @example
 * <ThemeProvider defaultTheme="system">
 *   <App />
 * </ThemeProvider>
 */
export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "tuxui-theme",
  attribute = "class",
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() =>
    typeof window === "undefined" ? defaultTheme : readStored(storageKey, defaultTheme)
  );
  const [system, setSystem] = useState<ResolvedTheme>(systemTheme);

  const resolvedTheme: ResolvedTheme = theme === "system" ? system : theme;

  // Track OS preference
  useEffect(() => {
    const mq = window.matchMedia(MEDIA);
    const onChange = () => setSystem(mq.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Apply to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (attribute === "class") {
      root.classList.remove("light", "dark");
      root.classList.add(resolvedTheme);
    } else {
      root.setAttribute("data-theme", resolvedTheme);
    }
    root.style.colorScheme = resolvedTheme;
  }, [resolvedTheme, attribute]);

  const setTheme = useCallback(
    (next: Theme) => {
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* storage unavailable — keep in memory only */
      }
      setThemeState(next);
    },
    [storageKey]
  );

  const toggleTheme = useCallback(
    () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    [resolvedTheme, setTheme]
  );

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, toggleTheme }),
    [theme, resolvedTheme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
