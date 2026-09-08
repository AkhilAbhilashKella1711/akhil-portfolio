"use client";

import { ThemeProvider as NextThemes } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes
      attribute="data-theme"
      defaultTheme="dark"
      // dark is the design; the OS preference and the toggle both override it
      enableSystem
      disableTransitionOnChange={false}
      storageKey="akhil-theme"
    >
      {children}
    </NextThemes>
  );
}
