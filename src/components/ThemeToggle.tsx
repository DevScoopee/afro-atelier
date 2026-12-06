"use client";

import { useTheme, type ThemeMode } from "./ThemeContext";

const CYCLE_ORDER: ThemeMode[] = ["system", "light", "dark"];

const LABELS: Record<ThemeMode, string> = {
  system: "System theme",
  light: "Light theme",
  dark: "Dark theme",
};

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const nextMode =
    CYCLE_ORDER[(CYCLE_ORDER.indexOf(theme) + 1) % CYCLE_ORDER.length];

  const handleCycle = () => {
    setTheme(nextMode);
  };

  return (
    <button
      type="button"
      onClick={handleCycle}
      aria-label={`${LABELS[theme]} (tap to switch to ${LABELS[nextMode]})`}
      title={`${LABELS[theme]} — tap for ${LABELS[nextMode]}`}
      className="glass-pill group relative inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:scale-105 hover:border-terracotta/50 cursor-pointer"
    >
      {theme === "light" ? (
        <svg
          className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : theme === "dark" ? (
        <svg
          className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        /* System default: sleek half-moon / auto-contrast crescent with subtle indicator dot */
        <svg
          className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.8 6.8 0 0 0 10 10z" />
          <circle
            cx="18"
            cy="6"
            r="1.6"
            fill={resolvedTheme === "dark" ? "currentColor" : "none"}
          />
        </svg>
      )}
      <span className="sr-only">{LABELS[theme]}</span>
    </button>
  );
}
