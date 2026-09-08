"use client";

import { useTheme } from "next-themes";

const MOON = "M20.4 14.2A8.6 8.6 0 1 1 9.8 3.6a6.9 6.9 0 0 0 10.6 10.6Z";
const SUN =
  "M12 7.8a4.2 4.2 0 1 0 0 8.4 4.2 4.2 0 0 0 0-8.4M12 2.4v2.3M12 19.3v2.3M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.4 12h2.3M19.3 12h2.3M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6";

/**
 * Both glyphs are always rendered and CSS picks the right one from
 * `[data-theme]`. That keeps the server and client markup identical — no
 * mount flag, no hydration mismatch, and the correct icon on first paint.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      className="tgl"
      type="button"
      aria-label="Switch theme"
      onClick={() => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        // The agent's studio environment map is baked per theme.
        requestAnimationFrame(() => window.__relight?.());
      }}
    >
      <svg
        width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden
      >
        <path className="moon" d={MOON} />
        <path className="sun" d={SUN} />
      </svg>
    </button>
  );
}
