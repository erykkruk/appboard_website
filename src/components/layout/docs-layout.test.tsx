import { describe, expect, it } from "bun:test";

import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { renderToStaticMarkup } from "react-dom/server";

import { ALL_DOC_PAGES } from "@/lib/docs";
import { getDocPageFor } from "@/lib/i18n/content/docs";
import {
  LOCALE_CONFIG,
  SITE_LOCALES,
  type SiteLocale,
} from "@/lib/i18n/locales";
import { absoluteUrl } from "@/lib/seo";

import { DocsLayout } from "./docs-layout";

type Schema = Record<string, unknown>;

const JSON_LD = /<script type="application\/ld\+json">(.*?)<\/script>/g;

function renderSchemas(locale: SiteLocale, slug: string): Schema[] {
  const html = renderToStaticMarkup(
    <PathnameContext.Provider
      value={`${LOCALE_CONFIG[locale].pathPrefix}/docs/${slug}`}
    >
      <DocsLayout locale={locale} slug={slug}>
        <p>Body</p>
      </DocsLayout>
    </PathnameContext.Provider>,
  );

  return [...html.matchAll(JSON_LD)].map((match) => JSON.parse(match[1]));
}

describe("docs guide structured data", () => {
  it("describes every guide in the language of the page", () => {
    for (const locale of SITE_LOCALES) {
      for (const { slug } of ALL_DOC_PAGES) {
        const [guide] = renderSchemas(locale, slug);
        const page = getDocPageFor(locale, slug);

        expect(guide, `${locale} ${slug}`).toMatchObject({
          "@type": "TechArticle",
          description: page?.description,
          headline: page?.title,
          inLanguage: LOCALE_CONFIG[locale].hreflang,
        });
      }
    }
  });

  it("leads from the home page through the docs to the guide", () => {
    const [, breadcrumbs] = renderSchemas("pl", "listings");
    const items = breadcrumbs.itemListElement as Schema[];

    expect(breadcrumbs["@type"]).toBe("BreadcrumbList");
    expect(items.map((item) => [item.name, item.item])).toEqual([
      ["Strona główna", absoluteUrl("/pl")],
      ["Dokumentacja", absoluteUrl("/pl/docs")],
      [getDocPageFor("pl", "listings")?.title, absoluteUrl("/pl/docs/listings")],
    ]);
  });
});
