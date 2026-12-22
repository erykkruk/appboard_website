import { beforeAll, describe, expect, it } from "bun:test";
import { join } from "node:path";

import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { BLOG_ARTICLES_BY_LOCALE } from "@/lib/blog";
import { LOCALE_CONFIG, LOCALES } from "@/lib/i18n/locales";
import { absoluteUrl, DEFAULT_SHARE_IMAGE } from "@/lib/seo";

import sitemap from "./sitemap";

import type { Metadata } from "next";

interface PageModule {
  default: ComponentType;
  metadata?: Metadata;
}

interface Page {
  html: string;
  links: Set<string>;
  metadata: Metadata;
}

const INTERNAL_LINK = /<a\b[^>]*?\shref="(\/[^"?#]*)/g;

const routes = new Set(
  [...new Bun.Glob("**/page.tsx").scanSync(import.meta.dir)]
    .map((file) => `/${file.replace(/\/?page\.tsx$/, "")}`)
    .sort(),
);

/** Pages by route. A route that only redirects exports no metadata. */
const pages = new Map<string, Page>();

function renderPage(route: string, component: ComponentType): string {
  return renderToStaticMarkup(
    createElement(
      PathnameContext.Provider,
      { value: route },
      createElement(component),
    ),
  );
}

function languagesOf(metadata: Metadata): Record<string, string> {
  return (metadata.alternates?.languages ?? {}) as Record<string, string>;
}

beforeAll(async () => {
  for (const route of routes) {
    const page: PageModule = await import(
      join(import.meta.dir, route, "page.tsx")
    );
    if (!page.metadata) continue;

    const html = renderPage(route, page.default);
    pages.set(route, {
      html,
      links: new Set(
        [...html.matchAll(INTERNAL_LINK)].map((match) => match[1]),
      ),
      metadata: page.metadata,
    });
  }
});

describe("pages", () => {
  it("name their own route as canonical", () => {
    expect(pages.size).toBeGreaterThan(0);

    for (const [route, { metadata }] of pages) {
      expect(metadata.alternates?.canonical, route).toBe(route);
      expect(metadata.openGraph?.url, route).toBe(route);
    }
  });

  it("list themselves and live, mutual translations in hreflang", () => {
    for (const [route, { metadata }] of pages) {
      const languages = languagesOf(metadata);
      const translations = Object.values(languages);
      if (translations.length === 0) continue;

      expect(translations, route).toContain(route);

      for (const translation of translations) {
        const counterpart = pages.get(translation);
        expect(counterpart, `${route} -> ${translation}`).toBeDefined();
        expect(
          languagesOf((counterpart as Page).metadata),
          `${route} <- ${translation}`,
        ).toEqual(languages);
      }
    }
  });

  it("have a share image for Open Graph and Twitter", () => {
    for (const [route, { metadata }] of pages) {
      const images = metadata.openGraph?.images as unknown[];
      expect(images, route).toHaveLength(1);
      expect(metadata.twitter?.images as unknown[], route).toEqual(images);
    }

    expect(pages.get("/pricing")?.metadata.openGraph?.images).toEqual([
      DEFAULT_SHARE_IMAGE,
    ]);
  });

  it("link only to routes that exist", () => {
    for (const [route, { links }] of pages) {
      for (const link of links) {
        expect(routes.has(link), `${route} links to ${link}`).toBe(true);
      }
    }
  });
});

describe("sitemap", () => {
  const entries = sitemap();

  it("lists every page once and no redirect", () => {
    expect(entries.map((entry) => entry.url).sort()).toEqual(
      [...pages.keys()].map(absoluteUrl).sort(),
    );
  });

  it("dates articles only, by their last real change", () => {
    const dates = new Map<string, string>();

    for (const locale of LOCALES) {
      for (const article of BLOG_ARTICLES_BY_LOCALE[locale] ?? []) {
        dates.set(
          absoluteUrl(
            `${LOCALE_CONFIG[locale].pathPrefix}/blog/${article.slug}`,
          ),
          article.updated ?? article.date,
        );
      }
    }

    for (const { lastModified, url } of entries) {
      expect(lastModified, url).toBe(dates.get(url) as string);
    }
  });
});

describe("related articles", () => {
  it("give every article two links from other articles", () => {
    for (const locale of LOCALES) {
      const prefix = `${LOCALE_CONFIG[locale].pathPrefix}/blog/`;
      const articles = [...pages].filter(([route]) => route.startsWith(prefix));
      expect(articles.length, prefix).toBeGreaterThan(0);

      for (const [route] of articles) {
        const inbound = articles.filter(
          ([other, { links }]) => other !== route && links.has(route),
        );
        expect(inbound.length, route).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
