import { describe, expect, it } from "bun:test";
import { join } from "node:path";

import { LOCALE_CONFIG, SITE_LOCALES } from "@/lib/i18n/locales";
import { SITE_NAME } from "@/lib/seo";

import type { Metadata } from "next";

const SECTIONS = ["blog", "docs", "faq", "opensource", "pricing"];

/** What a search result shows without cutting it off. */
const TITLE_LENGTH = { max: 60, min: 30 };
const DESCRIPTION_LENGTH = { max: 160, min: 110 };

const paths = SITE_LOCALES.flatMap((locale) =>
  SECTIONS.map((section) => `${LOCALE_CONFIG[locale].pathPrefix}/${section}`),
);

async function readMetadata(path: string): Promise<Metadata> {
  const page: { metadata: Metadata } = await import(
    join(import.meta.dir, path, "page.tsx")
  );

  return page.metadata;
}

describe("section pages", () => {
  it("have a title and a description of a useful length", async () => {
    for (const path of paths) {
      const { description, title } = await readMetadata(path);
      const shownTitle = `${title} | ${SITE_NAME}`;

      expect(shownTitle.length, path).toBeGreaterThanOrEqual(TITLE_LENGTH.min);
      expect(shownTitle.length, path).toBeLessThanOrEqual(TITLE_LENGTH.max);
      expect(description?.length, path).toBeGreaterThanOrEqual(
        DESCRIPTION_LENGTH.min,
      );
      expect(description?.length, path).toBeLessThanOrEqual(
        DESCRIPTION_LENGTH.max,
      );
    }
  });

  it("share no title or description with another language", async () => {
    const pages = await Promise.all(paths.map(readMetadata));

    expect(new Set(pages.map(({ title }) => title)).size).toBe(paths.length);
    expect(new Set(pages.map(({ description }) => description)).size).toBe(
      paths.length,
    );
  });
});
