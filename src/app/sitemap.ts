import type { MetadataRoute } from "next";
import { site, previewMode } from "@/data/site";
import { getInsights, getOffers } from "@/lib/content";

export const dynamic = "force-static";

// Built with the site, so it deploys wherever the site does. In private preview no pages are listed.
export default function sitemap(): MetadataRoute.Sitemap {
  if (previewMode) return [];
  const paths = ["", "/what-we-do", "/products", "/work", "/company", "/partners", "/business-check", "/insights", "/privacy", "/terms", ...getOffers().map((o) => `/offers/${o.slug}`), ...getInsights().map((a) => `/insights/${a.slug}`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
