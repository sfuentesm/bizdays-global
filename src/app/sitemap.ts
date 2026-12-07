import type { MetadataRoute } from "next";
import { getAllCountrySlugs, isIndexableCountryCode } from "@/lib/countries";
import { getAllPosts } from "@/lib/blog";
import { HOLIDAY_DATA_SOURCE } from "@/lib/data-source";
import { SITE_CONTENT_UPDATED, absoluteUrl, localeAlternates } from "@/lib/seo";

const LOCALES = ["en", "es"] as const;

/**
 * Sitemap — indexable, canonical URLs only, each with its hreflang
 * alternates and the date its content actually changed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const add = (
    path: string,
    lastModified: string,
    changeFrequency: "weekly" | "monthly",
    priority: number
  ) => {
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(`/${locale}${path}`),
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages: localeAlternates(path) },
      });
    }
  };

  const posts = getAllPosts().filter((post) => !post.noindex);
  const latestPostUpdate = posts
    .map((post) => post.updatedAt)
    .sort()
    .at(-1) ?? SITE_CONTENT_UPDATED;

  add("", SITE_CONTENT_UPDATED, "weekly", 1);
  add("/about", SITE_CONTENT_UPDATED, "monthly", 0.6);
  add("/blog", latestPostUpdate, "weekly", 0.8);

  for (const post of posts) {
    add(`/blog/${post.slug}`, post.updatedAt, "monthly", 0.7);
  }

  for (const { slug, code } of getAllCountrySlugs()) {
    if (!isIndexableCountryCode(code)) continue;
    add(`/calculator/business-days/${slug}`, HOLIDAY_DATA_SOURCE.adoptedAt, "monthly", 0.8);
  }

  return entries;
}
