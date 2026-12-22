import { BLOG_ARTICLES } from "@/lib/blog";
import { ALL_DOC_PAGES } from "@/lib/docs";
import { getChrome } from "@/lib/i18n/dictionaries";
import { DEFAULT_LOCALE, LOCALE_LIST, localeHome } from "@/lib/i18n/locales";
import { absoluteUrl, GITHUB_REPOS, SITE_NAME } from "@/lib/seo";
import { SITE_PAGES } from "@/lib/site-pages";

export const dynamic = "force-static";

interface LinkItem {
  description: string;
  title: string;
  url: string;
}

const SUMMARY =
  "AppBoard is a web panel for App Store Optimization (ASO): it manages App Store and Google Play listings, screenshots, tracked keywords and reviews, and runs at app.appboard.dev or on your own server.";

const SOURCE_CODE: LinkItem[] = [
  {
    description:
      "REST API, source-available under PolyForm Noncommercial 1.0.0.",
    title: "Backend",
    url: GITHUB_REPOS.backend,
  },
  {
    description:
      "In the backend repository. Runs locally over STDIO and has 34 tools. There is no hosted MCP server.",
    title: "MCP server",
    url: `${GITHUB_REPOS.backend}/blob/main/src/mcp/README.md`,
  },
  {
    description:
      "In the backend repository. Uploads a folder of screenshots and scores App Store keywords.",
    title: "CLI",
    url: `${GITHUB_REPOS.backend}/blob/main/src/cli/README.md`,
  },
  {
    description: "The web panel.",
    title: "Panel",
    url: GITHUB_REPOS.panel,
  },
  {
    description: "This website.",
    title: "Website",
    url: GITHUB_REPOS.website,
  },
];

const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

function renderSection(title: string, items: LinkItem[]): string {
  const links = items.map(
    (item) => `- [${item.title}](${item.url}): ${item.description}`,
  );

  return [`## ${title}`, "", ...links].join("\n");
}

/**
 * The site in the format of https://llmstxt.org. Links come from the page, docs
 * and blog registries, so the file cannot fall behind the site. "Optional" is a
 * name the format defines: a reader short on context may skip that section.
 */
export function GET(): Response {
  const sections = [
    `# ${SITE_NAME}`,
    `> ${SUMMARY}`,
    renderSection(
      "Main pages",
      SITE_PAGES.map((page) => ({ ...page, url: absoluteUrl(page.path) })),
    ),
    renderSection(
      "Free tools",
      getChrome(DEFAULT_LOCALE).freeTools.items.map((tool) => ({
        description: tool.description,
        title: tool.label,
        url: tool.href.startsWith("/") ? absoluteUrl(tool.href) : tool.href,
      })),
    ),
    renderSection(
      "Documentation",
      ALL_DOC_PAGES.map((page) => ({
        ...page,
        url: absoluteUrl(`/docs/${page.slug}`),
      })),
    ),
    renderSection(
      "Blog",
      BLOG_ARTICLES.map((article) => ({
        ...article,
        url: absoluteUrl(`/blog/${article.slug}`),
      })),
    ),
    renderSection("Source code", SOURCE_CODE),
    renderSection(
      "Optional",
      LOCALE_LIST.filter((config) => config.code !== DEFAULT_LOCALE).map(
        (config) => ({
          description: `This site in ${languageNames.of(config.code)}.`,
          title: config.label,
          url: absoluteUrl(localeHome(config.code)),
        }),
      ),
    ),
  ];

  return new Response(`${sections.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
