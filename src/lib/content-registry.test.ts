import { describe, expect, it } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import {
  BLOG_ARTICLES,
  BLOG_ARTICLES_BY_LOCALE,
  BLOG_ARTICLES_PL,
} from "./blog";
import { ALL_DOC_PAGES, DOCS_SECTIONS } from "./docs";
import { ALL_DOC_PAGES_PL } from "./i18n/content/docs";
import {
  BLOG_ONLY_LOCALES,
  DEFAULT_LOCALE,
  isPendingPath,
  LOCALE_CONFIG,
  localeFromPath,
  localeHome,
  LOCALES,
  scopeCoversPath,
  SITE_LOCALES,
  type Locale,
} from "./i18n/locales";
import {
  buildAlternates,
  findRoutePair,
  localesForPath,
  ROUTE_PAIRS,
  switcherOptions,
} from "./i18n/routes";

const APP_DIR = join(import.meta.dir, "..", "app");

function blogPath(locale: Locale, slug?: string): string {
  const index = `${LOCALE_CONFIG[locale].pathPrefix}/blog`;

  return slug ? `${index}/${slug}` : index;
}

describe("blog registry", () => {
  it("has a page for every registered article", () => {
    for (const article of BLOG_ARTICLES) {
      const pagePath = join(APP_DIR, "blog", article.slug, "page.tsx");
      expect(existsSync(pagePath)).toBe(true);
    }
  });

  it("has unique slugs and valid dates", () => {
    const slugs = BLOG_ARTICLES.map((article) => article.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const article of BLOG_ARTICLES) {
      expect(Number.isNaN(new Date(article.date).getTime())).toBe(false);
    }
  });
});

describe("polish blog registry", () => {
  it("has a page for every registered article", () => {
    for (const article of BLOG_ARTICLES_PL) {
      const pagePath = join(APP_DIR, "pl", "blog", article.slug, "page.tsx");
      expect(existsSync(pagePath)).toBe(true);
    }
  });

  it("has unique slugs, valid dates, and no date in the slug", () => {
    const slugs = BLOG_ARTICLES_PL.map((article) => article.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const article of BLOG_ARTICLES_PL) {
      expect(Number.isNaN(new Date(article.date).getTime())).toBe(false);
      expect(/\d{4}/.test(article.slug)).toBe(false);
    }
  });

});

describe("article translations", () => {
  const groups = ROUTE_PAIRS.filter((pair) =>
    Object.values(pair).some((path) => path.includes("/blog/")),
  );

  it("joins only registered articles, each in one group", () => {
    const seen = new Set<string>();
    expect(groups.length).toBeGreaterThan(0);

    for (const group of groups) {
      const entries = Object.entries(group) as [Locale, string][];
      expect(entries.length, JSON.stringify(group)).toBeGreaterThan(1);

      for (const [locale, path] of entries) {
        const slugs = (BLOG_ARTICLES_BY_LOCALE[locale] ?? []).map((article) =>
          blogPath(locale, article.slug),
        );
        expect(slugs).toContain(path);
        expect(seen.has(path), `${path} is in two groups`).toBe(false);
        seen.add(path);
      }
    }
  });

  it("keeps articles about different topics apart", () => {
    for (const slug of [
      "app-store-screenshot-sizes",
      "app-store-localization",
      "best-aso-tools",
    ]) {
      expect(findRoutePair(blogPath("en", slug)), slug).toBeNull();
      expect(buildAlternates(blogPath("en", slug)), slug).toEqual({});
    }

    expect(
      findRoutePair(blogPath("pl", "promocja-aplikacji-mobilnej")),
    ).toBeNull();
    expect(
      findRoutePair(blogPath("en", "app-store-optimization-services")),
    ).toEqual({
      de: "/de/blog/aso-agentur-kosten",
      en: "/blog/app-store-optimization-services",
      es: "/es/blog/agencia-aso-precios",
    });
  });

  it("keeps the Polish, German and Spanish guides together without x-default", () => {
    const paths = [
      "/pl/blog/app-store-connect-publikacja-aplikacji",
      "/de/blog/app-store-connect-app-veroeffentlichen",
      "/es/blog/app-store-connect-publicar-app",
    ];

    for (const path of paths) {
      expect(buildAlternates(path), path).toEqual({
        "de-DE": "/de/blog/app-store-connect-app-veroeffentlichen",
        "es-ES": "/es/blog/app-store-connect-publicar-app",
        "pl-PL": "/pl/blog/app-store-connect-publikacja-aplikacji",
      });
    }
  });
});

describe("docs registry", () => {
  it("has a page for every registered doc", () => {
    for (const page of ALL_DOC_PAGES) {
      const pagePath = join(APP_DIR, "docs", page.slug, "page.tsx");
      expect(existsSync(pagePath)).toBe(true);
    }
  });

  it("has unique slugs across sections", () => {
    const slugs = DOCS_SECTIONS.flatMap((section) =>
      section.pages.map((page) => page.slug),
    );
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("locale routing", () => {
  it("has a rendered page for every registered path", () => {
    for (const pair of ROUTE_PAIRS) {
      for (const [locale, path] of Object.entries(pair)) {
        const segments = path === "/" ? [] : path.slice(1).split("/");
        const pagePath = join(APP_DIR, ...segments, "page.tsx");
        expect(existsSync(pagePath), `${locale}: ${path}`).toBe(true);
      }
    }
  });

  it("pairs every route in both directions", () => {
    for (const pair of ROUTE_PAIRS) {
      for (const path of Object.values(pair)) {
        expect(findRoutePair(path), path).toEqual(pair);
      }
    }
  });

  it("keeps the default locale unprefixed and other locales prefixed", () => {
    for (const pair of ROUTE_PAIRS) {
      for (const [locale, path] of Object.entries(pair)) {
        expect(localeFromPath(path), path).toBe(locale as Locale);
      }
    }
  });

  it("mirrors the docs registry across locales", () => {
    expect(ALL_DOC_PAGES_PL.map((page) => page.slug)).toEqual(
      ALL_DOC_PAGES.map((page) => page.slug),
    );
    for (const page of ALL_DOC_PAGES_PL) {
      expect(page.title.length).toBeGreaterThan(0);
      expect(page.description.length).toBeGreaterThan(0);
    }
  });
});

describe("locale scope", () => {
  it("lets a site locale serve everything and a blog locale only the blog", () => {
    expect(scopeCoversPath("site", "/pricing")).toBe(true);
    expect(scopeCoversPath("site", "/blog/best-aso-tools")).toBe(true);

    expect(scopeCoversPath("blog", "/blog")).toBe(true);
    expect(scopeCoversPath("blog", "/blog/best-aso-tools")).toBe(true);
    expect(scopeCoversPath("blog", "/pricing")).toBe(false);
    expect(scopeCoversPath("blog", "/")).toBe(false);
    expect(scopeCoversPath("blog", "/docs/listings")).toBe(false);
  });

  it("does not treat a lookalike marketing path as a blog path", () => {
    expect(scopeCoversPath("blog", "/blogging")).toBe(false);
  });

  it("lands a blog-only locale on its blog index", () => {
    for (const locale of LOCALES) {
      const home = localeHome(locale);
      if (LOCALE_CONFIG[locale].scope === "blog") {
        expect(home.endsWith("/blog")).toBe(true);
      }
      expect(findRoutePair(home), `${locale} home ${home}`).not.toBeNull();
    }
  });

  it("only advertises locales that actually serve the path", () => {
    for (const pair of ROUTE_PAIRS) {
      for (const path of Object.values(pair)) {
        for (const locale of localesForPath(path)) {
          expect(LOCALE_CONFIG[locale].scope === "site" || path.includes("/blog")).toBe(true);
        }

        const { "x-default": fallback, ...advertised } = buildAlternates(path);
        expect(Object.values(advertised).sort(), path).toEqual(
          Object.values(pair).sort(),
        );
        expect(fallback, path).toBe(pair[DEFAULT_LOCALE] as string);
      }
    }
  });

  it("invents no alternate for a path outside the registry", () => {
    expect(localesForPath("/blog/keyword-research-for-apps")).toEqual([]);
    expect(buildAlternates("/blog/keyword-research-for-apps")).toEqual({});
    expect(buildAlternates("/not-a-real-page")).toEqual({});
  });

  it("offers exactly the paired locales in the switcher", () => {
    for (const pair of ROUTE_PAIRS) {
      for (const path of Object.values(pair)) {
        if (path.includes("/blog/")) continue;
        const options = switcherOptions(path);
        expect(options.map((option) => option.href).sort()).toEqual(
          Object.values(pair).sort(),
        );
      }
    }
  });

  it("switches an article to its translation, or to the blog of that language", () => {
    for (const locale of LOCALES) {
      for (const article of BLOG_ARTICLES_BY_LOCALE[locale] ?? []) {
        const path = blogPath(locale, article.slug);
        const pair = findRoutePair(path) ?? {};
        const hrefs = Object.fromEntries(
          switcherOptions(path).map((option) => [option.config.code, option.href]),
        );

        expect(hrefs[locale], path).toBe(path);

        for (const target of LOCALES) {
          if (target === locale) continue;
          expect(hrefs[target], `${path} -> ${target}`).toBe(
            pair[target] ?? blogPath(target),
          );
        }
      }
    }
  });

  it("falls back to site locales on an unknown path", () => {
    const options = switcherOptions("/not-a-real-page");
    expect(options.length).toBeGreaterThan(0);
    for (const option of options) {
      expect(option.config.scope).toBe("site");
      expect(option.href).toBe(localeHome(option.config.code));
    }
  });
});

describe("locale scopes", () => {
  it("keeps the site and blog-only locale tuples disjoint and complete", () => {
    const all = [...SITE_LOCALES, ...BLOG_ONLY_LOCALES].sort();
    expect(all).toEqual([...LOCALES].sort());
    for (const locale of BLOG_ONLY_LOCALES) {
      expect(SITE_LOCALES).not.toContain(locale);
      expect(LOCALE_CONFIG[locale].scope).toBe("blog");
    }
    for (const locale of SITE_LOCALES) {
      expect(LOCALE_CONFIG[locale].scope).toBe("site");
    }
  });

  it("registers every marketing route for every site locale", () => {
    for (const pair of ROUTE_PAIRS) {
      const englishPath = pair[DEFAULT_LOCALE];
      if (!englishPath || englishPath.startsWith("/blog")) continue;

      for (const locale of SITE_LOCALES) {
        // A page a locale has not translated yet is left out on purpose, so
        // nothing links to a localized URL that would 404.
        if (isPendingPath(locale, englishPath)) {
          expect(pair[locale], `${locale} must not claim ${englishPath}`).toBeUndefined();
          continue;
        }
        expect(pair[locale], `${locale} must serve ${englishPath}`).toBeDefined();
      }
    }
  });

  it("offers every locale on both an article and a marketing page", () => {
    const onArticle = switcherOptions("/blog/best-aso-tools").map(
      (option) => option.config.code,
    );
    expect(onArticle.sort()).toEqual([...LOCALES].sort());

    const onPricing = switcherOptions("/pricing").map(
      (option) => option.config.code,
    );
    expect(onPricing.sort()).toEqual([...LOCALES].sort());
  });

  it("has a page and a registry entry for every locale's articles", () => {
    for (const locale of LOCALES) {
      const articles = BLOG_ARTICLES_BY_LOCALE[locale] ?? [];
      expect(articles.length).toBeGreaterThan(0);
      const prefix = LOCALE_CONFIG[locale].pathPrefix.replace(/^\//, "");
      for (const article of articles) {
        const segments = prefix
          ? [APP_DIR, prefix, "blog", article.slug, "page.tsx"]
          : [APP_DIR, "blog", article.slug, "page.tsx"];
        expect(existsSync(join(...segments)), `${locale}: ${article.slug}`).toBe(
          true,
        );
        expect(/\d{4}/.test(article.slug), `date in slug: ${article.slug}`).toBe(
          false,
        );
      }
    }
  });

  it("has a marketing page file for every site locale", () => {
    for (const locale of SITE_LOCALES) {
      const prefix = LOCALE_CONFIG[locale].pathPrefix.replace(/^\//, "");
      const segments = prefix ? [APP_DIR, prefix, "page.tsx"] : [APP_DIR, "page.tsx"];
      expect(existsSync(join(...segments)), `${locale}: home`).toBe(true);
    }
  });
});
