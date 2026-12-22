import { describe, expect, it } from "bun:test";

import {
  DEFAULT_LOCALE,
  SITE_LOCALES,
  type SiteLocale,
} from "@/lib/i18n/locales";

import { DOCS_SECTIONS_BY_LOCALE } from "./content/docs";
import { FAQ_PAGE_CONTENT } from "./content/faq";
import { HOME_CONTENT } from "./content/home";
import { OPEN_SOURCE_CONTENT } from "./content/opensource";
import { PRICING_CONTENT } from "./content/pricing";

const YES: Record<SiteLocale, string> = {
  de: "Ja.",
  en: "Yes.",
  es: "Sí.",
  pl: "Tak.",
};

const END_TO_END = /end-to-end|ende-zu-ende|extremo a extremo/i;
const OPTIONAL = /optional|opcjonaln|opcional/i;

function findTexts(value: unknown): string[] {
  if (typeof value === "string") {
    return [value];
  }

  if (typeof value !== "object" || value === null) {
    return [];
  }

  return Object.values(value).flatMap(findTexts);
}

describe("product claims in every language", () => {
  it("say that AppBoard can be tried without connecting an app", () => {
    for (const locale of SITE_LOCALES) {
      const [tryIt] = HOME_CONTENT[locale].faq.entries;

      expect(tryIt.answer, locale).toStartWith(YES[locale]);
    }
  });

  it("call end-to-end encryption optional wherever they mention it", () => {
    // Credentials are encrypted with a server key until a workspace turns the
    // vault on, so end-to-end encryption must never read like the default.
    const claims = findTexts([
      DOCS_SECTIONS_BY_LOCALE,
      FAQ_PAGE_CONTENT,
      HOME_CONTENT,
      OPEN_SOURCE_CONTENT,
      PRICING_CONTENT,
    ]).filter((text) => END_TO_END.test(text));

    expect(claims.length).toBeGreaterThan(0);

    for (const claim of claims) {
      expect(claim).toMatch(OPTIONAL);
    }
  });
});

describe("feature cards", () => {
  it("bring their own link label outside English", () => {
    // FeatureCard falls back to an English label.
    for (const locale of SITE_LOCALES) {
      if (locale === DEFAULT_LOCALE) continue;

      for (const card of HOME_CONTENT[locale].features.items) {
        if (!card.href) continue;

        expect(card.linkLabel, `${locale}: ${card.title}`).toBeTruthy();
      }
    }
  });
});
