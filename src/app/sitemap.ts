import type { MetadataRoute } from "next";
import site from "@/data/site.json";
import { NAV } from "@/data/content";

// Static export: generated once at build time into out/sitemap.xml.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // one page, nine anchors — listing them helps a crawler see the sections
    ...NAV.slice(1).map((n) => ({
      url: `${site.url}/#${n.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
