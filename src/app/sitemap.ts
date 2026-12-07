import type { MetadataRoute } from "next";
import { site, previewMode } from "@/data/site";
import { getOffers } from "@/lib/content";

export const dynamic = "force-static";

// Built with the site, so it deploys wherever the site does. Insights stays out until it is approved
// (gream-site-handoff/HANDOFF.md). In private preview no pages are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  if (previewMode) return [];
  const paths = ["", "/what-we-do", "/products", "/work", "/company", "/partners", "/business-check", "/privacy", "/terms", ...getOffers().map((o) => `/offers/${o.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
