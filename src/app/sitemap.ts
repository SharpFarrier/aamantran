import type { MetadataRoute } from "next";
import { SITE, DESIGNS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/pricing", "/brief", "/faq", "/contact", "/privacy", "/terms", "/refund", ...DESIGNS.map((d) => `/demo/${d.slug}`)];
  const now = new Date();
  return routes.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
