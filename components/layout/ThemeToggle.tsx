"use client";

import { useEffect, useState } from "react";
import {
  THEME_MODE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme/constants";
import { SunIcon } from "@/components/icons/SunIcon";
import { MoonIcon } from "@/components/icons/MoonIcon";

function readCurrentTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    // Deliberately deferred to an effect: `document` doesn't exist during
    // SSR, and reading it during the initial client render (instead of
    // after mount) would make this render diverge from the server-rendered
    // HTML and trigger a hydration mismatch. Server and first client paint
    // both render the neutral placeholder below; only after mount do we
    // swap in the real icon for the theme the init script already applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(readCurrentTheme());
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    localStorage.setItem(THEME_MODE_STORAGE_KEY, "manual");
    setTheme(next);
  }

  if (!theme) {
    return <span className="h-8 w-8" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-text-muted hover:text-text"
    >
      {theme === "light" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
