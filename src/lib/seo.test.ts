import { describe, expect, it } from "bun:test";

import {
  alt as routeAlt,
  size as routeSize,
} from "../app/opengraph-image";
import { buildAlternates } from "./i18n/routes";
import { buildPageMetadata, DEFAULT_SHARE_IMAGE } from "./seo";

describe("share image", () => {
  it("falls back to the site image for Open Graph and Twitter", () => {
    const metadata = buildPageMetadata({ description: "Text", path: "/pricing" });

    expect(metadata.openGraph?.images).toEqual([DEFAULT_SHARE_IMAGE]);
    expect(metadata.twitter?.images).toEqual([DEFAULT_SHARE_IMAGE]);
  });

  it("describes the image the /opengraph-image route really serves", () => {
    expect(DEFAULT_SHARE_IMAGE).toEqual({
      alt: routeAlt,
      height: routeSize.height,
      url: "/opengraph-image",
      width: routeSize.width,
    });
  });

  it("takes an image and alt text from the page", () => {
    const image = { alt: "Size table", url: "/images/blog/sizes.png" };
    const metadata = buildPageMetadata({
      description: "Text",
      image,
      path: "/pricing",
    });

    expect(metadata.openGraph?.images).toEqual([image]);
    expect(metadata.twitter?.images).toEqual([image]);
  });
});

describe("hreflang", () => {
  it("follows the page's own path, not what the page passes in", () => {
    const metadata = buildPageMetadata({
      description: "Text",
      languages: buildAlternates("/blog/app-preview-video-vs-screenshots"),
      path: "/de/blog/app-store-optimierung",
    });

    expect(metadata.alternates?.languages).toEqual({
      "de-DE": "/de/blog/app-store-optimierung",
      "es-ES": "/es/blog/posicionamiento-aso",
      "pl-PL": "/pl/blog/pozycjonowanie-aplikacji-mobilnych",
    });
  });

  it("is left out for a page without a translation", () => {
    const metadata = buildPageMetadata({
      description: "Text",
      path: "/blog/best-aso-tools",
    });

    expect(metadata.alternates).toEqual({ canonical: "/blog/best-aso-tools" });
  });
});
