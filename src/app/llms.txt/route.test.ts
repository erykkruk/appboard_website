import { describe, expect, it } from "bun:test";

import { BLOG_ARTICLES } from "@/lib/blog";
import { ALL_DOC_PAGES } from "@/lib/docs";
import { getChrome } from "@/lib/i18n/dictionaries";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { SITE_PAGES } from "@/lib/site-pages";

import sitemap from "../sitemap";
import { GET } from "./route";

const LINK_LINE = /^- \[([^\]]+)\]\((https:\/\/[^)\s]+)\): (\S.*)$/;

async function readLines(): Promise<string[]> {
  return (await GET().text()).split("\n");
}

async function readLinks(): Promise<string[]> {
  return (await readLines())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.match(LINK_LINE)?.[2] ?? `broken line: ${line}`);
}

describe("llms.txt", () => {
  it("is plain text", () => {
    const response = GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe(
      "text/plain; charset=utf-8",
    );
  });

  it("follows the llmstxt.org order: title, summary, lists of links", async () => {
    const [title, blank, summary, ...rest] = await readLines();

    expect(title).toBe("# AppBoard");
    expect(blank).toBe("");
    expect(summary).toMatch(/^> AppBoard is [^.]+(\.[^\s.]+)*[^.]*\.$/);

    for (const line of rest) {
      expect(line).toMatch(/^(|## \S.*|- .*)$/);
      if (line.startsWith("- ")) expect(line).toMatch(LINK_LINE);
    }
  });

  it("lists every main page, guide, article and free tool", async () => {
    const links = await readLinks();
    const expected = [
      ...SITE_PAGES.map((page) => absoluteUrl(page.path)),
      ...ALL_DOC_PAGES.map((page) => absoluteUrl(`/docs/${page.slug}`)),
      ...BLOG_ARTICLES.map((article) => absoluteUrl(`/blog/${article.slug}`)),
      ...getChrome("en").freeTools.items.map((tool) =>
        tool.href.startsWith("/") ? absoluteUrl(tool.href) : tool.href,
      ),
    ];

    expect(links).toEqual(expect.arrayContaining(expected));
    expect(new Set(links).size).toBe(links.length);
  });

  it("links only to pages of this site that are in the sitemap", async () => {
    const pages = sitemap().map((entry) => entry.url);
    const own = (await readLinks()).filter(
      (link) => link === SITE_URL || link.startsWith(`${SITE_URL}/`),
    );

    expect(own.length).toBeGreaterThan(0);
    for (const link of own) {
      expect(pages).toContain(link);
    }
  });

  it("says where the MCP server runs and does not promise a hosted one", async () => {
    const text = (await readLines()).join("\n");

    expect(text).toContain("locally over STDIO");
    expect(text).toContain("There is no hosted MCP server");
  });
});
