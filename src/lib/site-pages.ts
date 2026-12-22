export interface SitePage {
  changeFrequency: "monthly" | "weekly" | "yearly";
  /** One line about the page, printed in llms.txt. */
  description: string;
  path: string;
  priority: number;
  title: string;
}

/**
 * The main pages by English path. The sitemap and llms.txt are built from this
 * list plus the docs and blog registries, so a new page needs an entry here. A
 * route that only redirects does not belong in it.
 */
export const SITE_PAGES: SitePage[] = [
  {
    changeFrequency: "weekly",
    description: "What AppBoard does, with a tour of the panel.",
    path: "/",
    priority: 1,
    title: "Home",
  },
  {
    changeFrequency: "monthly",
    description: "Free during the beta, and the plans that are to follow it.",
    path: "/pricing",
    priority: 0.8,
    title: "Pricing",
  },
  {
    changeFrequency: "weekly",
    description:
      "Articles about metadata, keywords, screenshots and reviews in both stores.",
    path: "/blog",
    priority: 0.8,
    title: "Blog",
  },
  {
    changeFrequency: "weekly",
    description: "Setup guides and how each part of the panel works.",
    path: "/docs",
    priority: 0.8,
    title: "Documentation",
  },
  {
    changeFrequency: "monthly",
    description:
      "Short answers about the demo, store connections, credentials, publishing and pricing.",
    path: "/faq",
    priority: 0.7,
    title: "FAQ",
  },
  {
    changeFrequency: "monthly",
    description:
      "The backend, panel and website repositories, and the PolyForm Noncommercial 1.0.0 license.",
    path: "/opensource",
    priority: 0.6,
    title: "Source code and license",
  },
  {
    changeFrequency: "yearly",
    description: "What data AppBoard collects and how it is stored.",
    path: "/policy",
    priority: 0.3,
    title: "Privacy policy",
  },
  {
    changeFrequency: "yearly",
    description: "The terms for using AppBoard.",
    path: "/terms",
    priority: 0.3,
    title: "Terms of service",
  },
];
