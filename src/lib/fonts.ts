import { Archivo, DM_Mono, Newsreader } from "next/font/google";

/**
 * The three faces the design uses. next/font downloads and self-hosts them at
 * build time, so the static export carries its own fonts and makes no
 * request to Google at runtime.
 */
export const sans = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
  display: "swap",
});

export const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const serif = Newsreader({
  subsets: ["latin"],
  style: ["italic"],
  weight: ["300", "400", "500"],
  variable: "--font-serif",
  display: "swap",
});
