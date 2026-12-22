import { BLOG_ARTICLES_BY_LOCALE } from "@/lib/blog";
import { ALL_DOC_PAGES } from "@/lib/docs";
import { DEFAULT_LOCALE } from "@/lib/i18n/locales";
import { getLocalizedPath, localesForPath } from "@/lib/i18n/routes";
import { absoluteUrl } from "@/lib/seo";
import { SITE_PAGES } from "@/lib/site-pages";

import type { MetadataRoute } from "next";

/**
 * Only articles carry lastModified, because only they have a known date. A build
 * time on every page teaches crawlers to ignore the field.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pageEntries: MetadataRoute.Sitemap = SITE_PAGES.flatMap((page) =>
    localesForPath(page.path).map((locale) => ({
      changeFrequency: page.changeFrequency,
      priority:
        locale === DEFAULT_LOCALE
          ? page.priority
          : Math.max(0.1, page.priority - 0.1),
      url: absoluteUrl(getLocalizedPath(page.path, locale)),
    })),
  );

  const docEntries: MetadataRoute.Sitemap = ALL_DOC_PAGES.flatMap((page) =>
    localesForPath(`/docs/${page.slug}`).map((locale) => ({
      changeFrequency: "monthly" as const,
      priority: 0.6,
      url: absoluteUrl(getLocalizedPath(`/docs/${page.slug}`, locale)),
    })),
  );

  const blogEntries: MetadataRoute.Sitemap = Object.entries(
    BLOG_ARTICLES_BY_LOCALE,
  ).flatMap(([locale, articles]) =>
    articles.map((article) => ({
      changeFrequency: "monthly" as const,
      lastModified: article.updated ?? article.date,
      priority: 0.6,
      url: absoluteUrl(
        locale === DEFAULT_LOCALE
          ? `/blog/${article.slug}`
          : `/${locale}/blog/${article.slug}`,
      ),
    })),
  );

  return [...pageEntries, ...docEntries, ...blogEntries];
}
