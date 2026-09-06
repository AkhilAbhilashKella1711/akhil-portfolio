import type { Metadata, Viewport } from "next";
import { instrument, sans, mono } from "@/lib/fonts";
import { PERSON } from "@/data/content";
import site from "@/data/site.json";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  // src/data/site.json is the single source of truth for the live domain
  metadataBase: new URL(site.url),
  title: {
    default: `${PERSON.name} — ${PERSON.title}, ${PERSON.company}`,
    template: `%s · ${PERSON.name}`,
  },
  description: PERSON.summary,
  keywords: [
    "Akhil Abhilash", "AI Engineer", "Python Backend Engineer", "FastAPI",
    "Agentic AI", "Graph RAG", "LLM orchestration", "Founding Engineer", "Wexa AI", "CodeMesh",
  ],
  authors: [{ name: PERSON.name, url: PERSON.github }],
  creator: PERSON.name,
  openGraph: {
    type: "profile",
    title: `${PERSON.name} — ${PERSON.title}`,
    description: PERSON.tagline,
    siteName: PERSON.name,
    locale: "en_IN",
    url: site.url,
  },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image", title: PERSON.name, description: PERSON.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F2EE" },
    { media: "(prefers-color-scheme: dark)", color: "#06070B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${instrument.variable}`}
    >
      <body>
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
