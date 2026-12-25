import type { MetadataRoute } from "next";
import { SITE_CONFIG, SECTION_DESKS, INSTITUTIONAL_LINKS } from "@/lib/site";
import { ARTICLES } from "@/data/editorial";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...SECTION_DESKS.map((desk) => ({
      url: `${SITE_CONFIG.url}${desk.href}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...INSTITUTIONAL_LINKS.map((item) => ({
      url: `${SITE_CONFIG.url}${item.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE_CONFIG.url}/articles/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
