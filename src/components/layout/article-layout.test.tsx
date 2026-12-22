import { describe, expect, it } from "bun:test";

import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { renderToStaticMarkup } from "react-dom/server";

import { getArticlesFor, type BlogArticle } from "@/lib/blog";
import { LOCALE_CONFIG, type Locale } from "@/lib/i18n/locales";

import { ArticleLayout } from "./article-layout";

function findArticle(locale: Locale, slug: string): BlogArticle {
  const article = getArticlesFor(locale).find((item) => item.slug === slug);

  if (!article) {
    throw new Error(`No ${locale} article ${slug}`);
  }

  return article;
}

function render(locale: Locale, article: BlogArticle, stale?: string): string {
  return renderToStaticMarkup(
    <PathnameContext.Provider
      value={`${LOCALE_CONFIG[locale].pathPrefix}/blog/${article.slug}`}
    >
      <ArticleLayout article={article} locale={locale} translationHref={stale}>
        <p>Body</p>
      </ArticleLayout>
    </PathnameContext.Provider>,
  );
}

/** The "read in ..." link of the article itself, not the header switcher. */
function translationLink(html: string): string | undefined {
  return html.match(/<a [^>]*href="([^"]*)"[^>]*>(?:Przeczytaj po polsku|Read in English)</)?.[1];
}

describe("translation link", () => {
  it("points at the registered translation", () => {
    expect(
      translationLink(
        render("en", findArticle("en", "app-preview-video-vs-screenshots")),
      ),
    ).toBe("/pl/blog/wideo-promocyjne-aplikacji");
    expect(
      translationLink(render("de", findArticle("de", "aso-agentur-kosten"))),
    ).toBe("/blog/app-store-optimization-services");
  });

  it("is missing when the article has no such translation", () => {
    const cases: [Locale, string][] = [
      ["en", "app-store-optimization-services"],
      ["en", "best-aso-tools"],
      ["es", "posicionamiento-aso"],
      ["pl", "promocja-aplikacji-mobilnej"],
    ];

    for (const [locale, slug] of cases) {
      expect(
        translationLink(render(locale, findArticle(locale, slug), "/blog/other")),
        slug,
      ).toBeUndefined();
    }
  });
});

describe("dates", () => {
  const updatedLines: Record<Locale, [slug: string, line: string]> = {
    de: ["app-store-optimierung", "Aktualisiert am 2. September 2026"],
    en: ["best-aso-tools", "Updated September 2, 2026"],
    es: ["posicionamiento-aso", "Actualizado el 2 de septiembre de 2026"],
    pl: ["promocja-aplikacji-mobilnej", "Zaktualizowano 2 września 2026"],
  };

  it("shows and marks up the update in the language of the page", () => {
    for (const [locale, [slug, line]] of Object.entries(updatedLines)) {
      const article = findArticle(locale as Locale, slug);
      const html = render(locale as Locale, {
        ...article,
        updated: "2026-09-02",
      });

      expect(html.replace(/<[^>]+>/g, ""), slug).toContain(line);
      expect(html, slug).toContain(`"datePublished":"${article.date}"`);
      expect(html, slug).toContain('"dateModified":"2026-09-02"');
    }
  });

  it("falls back to the publish date without an update line", () => {
    const article = { ...findArticle("en", "best-aso-tools"), updated: undefined };
    const html = render("en", article);

    expect(html).toContain(`"dateModified":"${article.date}"`);
    expect(html).not.toContain("Updated ");
  });
});
