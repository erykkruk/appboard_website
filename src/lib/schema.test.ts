import { describe, expect, it } from "bun:test";

import {
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
  buildTechArticleSchema,
} from "./schema";
import { DISCORD_URL, GITHUB_URL, REDDIT_URL } from "./seo";

describe("organization", () => {
  it("names its public profiles", () => {
    expect(buildOrganizationSchema().sameAs).toEqual([
      GITHUB_URL,
      DISCORD_URL,
      REDDIT_URL,
    ]);
  });
});

describe("software application", () => {
  const features = buildSoftwareApplicationSchema().featureList as string[];

  it("lists each feature once", () => {
    expect(new Set(features).size).toBe(features.length);
  });

  it("claims nothing the product does not do", () => {
    // Nobody can be invited to a workspace, the vault is off by default, and
    // there is no hosted MCP server.
    const text = features.join("\n");

    expect(text).not.toMatch(/\bteams?\b|\broles?\b/i);
    expect(text).toMatch(/optional end-to-end encrypted vault/);
    expect(text).toMatch(/MCP server that runs locally/);
  });
});

describe("docs guide", () => {
  it("describes the guide without inventing a date", () => {
    const schema = buildTechArticleSchema({
      description: "How to connect",
      inLanguage: "pl-PL",
      path: "/pl/docs/connect-app-store",
      title: "App Store Connect",
    });

    expect(schema).toMatchObject({
      "@type": "TechArticle",
      description: "How to connect",
      headline: "App Store Connect",
      inLanguage: "pl-PL",
      url: "https://appboard.dev/pl/docs/connect-app-store",
    });
    expect(schema).not.toHaveProperty("datePublished");
    expect(schema).not.toHaveProperty("dateModified");
  });
});
