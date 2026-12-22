import { describe, expect, it } from "bun:test";

import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { renderToStaticMarkup } from "react-dom/server";

import { getChrome } from "@/lib/i18n/dictionaries";

import NotFound, { metadata } from "./not-found";

const html = renderToStaticMarkup(
  <PathnameContext.Provider value="/_not-found">
    <NotFound />
  </PathnameContext.Provider>,
);
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));

describe("404 page", () => {
  it("leaves the robots tag to Next.js, which adds noindex to every 404", () => {
    expect(metadata.robots).toBeNull();
  });

  it("has one heading and leads to the tools, the docs and the blog", () => {
    const tools = getChrome("en").freeTools.items.map((tool) => tool.href);

    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    for (const href of ["/", "/docs", "/blog", ...tools]) {
      expect(main).toContain(`href="${href}"`);
    }
  });

  it("keeps the site header and footer", () => {
    expect(html).toContain("<header");
    expect(html).toContain("<footer");
  });
});
