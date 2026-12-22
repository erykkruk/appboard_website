import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/layout/article-layout";
import { JsonLd } from "@/components/ui";
import { buildBlogAlternates, getArticle } from "@/lib/blog";
import { buildFaqSchema } from "@/lib/schema";
import { APP_URL, buildPageMetadata, GITHUB_URL } from "@/lib/seo";

import type { FaqEntry } from "@/lib/schema";
import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "best-aso-tools";
const article = getArticle(SLUG);

/** The day every price and limit on this page was read on the vendor's site. */
const CHECKED_ON = "December 22, 2026";

interface PriceRow {
  entryPlan: string;
  href: string;
  keywords500: string;
  tool: string;
  withoutPaying: string;
}

/** Monthly billing, cheapest paid plan first. AppBoard has none, so it is last. */
const PRICES: PriceRow[] = [
  {
    entryPlan:
      "$9, billed yearly: unlimited apps and keywords, App Store only",
    href: "https://tryastro.app/",
    keywords500: "$9",
    tool: "Astro",
    withoutPaying: "Demo with 1 app, 10 keywords",
  },
  {
    entryPlan: "Connector, $9: 3 apps, 500 keywords, no automatic rank tracking",
    href: "https://asostudio.app/pricing",
    keywords500: "$19 (Indie: 10 apps, 5,000 keywords)",
    tool: "ASO Studio",
    withoutPaying: "Trial, 3 or 7 days, card required",
  },
  {
    entryPlan: "Connect, $9.99: 5 apps, no keywords",
    href: "https://appfigures.com/platform/pricing",
    keywords500: "$149.99 (Optimize)",
    tool: "Appfigures",
    withoutPaying: "Free plan with 5 apps",
  },
  {
    entryPlan: "Basic, $9.99: 5 apps, 50 keywords",
    href: "https://appdrift.co/pricing",
    keywords500: "$19.99 (Indie: 10 apps, 2,500 keywords)",
    tool: "AppDrift",
    withoutPaying: "1 app, 5 keywords",
  },
  {
    entryPlan:
      "$9.99: sold as unlimited, fair use up to 100 apps and 2,500 keywords",
    href: "https://www.applyra.io/pricing",
    keywords500: "$9.99",
    tool: "Applyra",
    withoutPaying: "1 app, 5 keywords",
  },
  {
    entryPlan: "Indie, $10: 5 apps, 1,000 pairs of keyword and country",
    href: "https://asobeast.com/pricing",
    keywords500: "$10",
    tool: "AsoBeast",
    withoutPaying: "Free if you host it yourself",
  },
  {
    entryPlan: "Starter, $12: 3 apps, 250 keywords",
    href: "https://asomap.com/",
    keywords500: "$29 (Pro: 10 apps, 2,000 keywords)",
    tool: "ASOMap",
    withoutPaying: "1 app, 25 keywords",
  },
  {
    entryPlan: "Lite, $15: 5 apps, 100 keywords",
    href: "https://www.mobileaction.co/pricing/",
    keywords500: "$69 (Basic: 8 apps, 500 keywords)",
    tool: "MobileAction",
    withoutPaying: "7-day trial, card required",
  },
  {
    entryPlan:
      "EUR 15.99, or EUR 49 a year: unlimited apps and keywords, desktop app",
    href: "https://asomaster.app/",
    keywords500: "EUR 15.99",
    tool: "ASOMaster",
    withoutPaying: "3-day trial, card required",
  },
  {
    entryPlan: "Console, $19 per seat: listing editing, no keyword tracking",
    href: "https://aso.dev/pricing/",
    keywords500: "$39 per seat (Indie: unlimited keywords, App Store only)",
    tool: "ASO.dev",
    withoutPaying: "3-day trial",
  },
  {
    entryPlan: "ASO, $29: 2 sources, 500 keywords, 30 days of history",
    href: "https://appfollow.io/pricing",
    keywords500: "$0 (Free: 500 keywords, 7 days of history)",
    tool: "AppFollow",
    withoutPaying: "2 sources, 500 keywords",
  },
  {
    entryPlan: "Indie, $29: 10 apps, 2,500 keywords",
    href: "https://trysonar.app/#pricing",
    keywords500: "$29",
    tool: "Sonar",
    withoutPaying: "7-day trial, card required",
  },
  {
    entryPlan: "Indie, $59: 5 apps, 500 keywords",
    href: "https://asomobile.net/en/pricing/",
    keywords500: "$59",
    tool: "ASOMobile",
    withoutPaying: "2 apps, 20 keywords",
  },
  {
    entryPlan:
      "PRO ASO, $59: 2 apps, 700 keywords. An AI-only plan starts at $39",
    href: "https://asodesk.com/pricing",
    keywords500: "$59",
    tool: "Asodesk",
    withoutPaying: "1 app, 200 keywords, after a 7-day trial that needs a card",
  },
  {
    entryPlan: "Essentials, EUR 69: 2 apps, 500 keywords",
    href: "https://appradar.com/pricing",
    keywords500: "EUR 69",
    tool: "App Radar",
    withoutPaying: "7-day trial, card required",
  },
  {
    entryPlan: "Essential, $99: 5 apps, 500 keywords",
    href: "https://www.apptweak.com/en/pricing",
    keywords500: "$99",
    tool: "AppTweak",
    withoutPaying: "7-day trial, card required; free plan for estimates only",
  },
  {
    entryPlan: "By quote",
    href: "https://sensortower.com/demo",
    keywords500: "By quote",
    tool: "Sensor Tower",
    withoutPaying: "Demo",
  },
  {
    entryPlan: "No paid plan yet",
    href: "/pricing",
    keywords500: "Up to 80 keywords per market and app",
    tool: "AppBoard (ours)",
    withoutPaying: "Free while in beta",
  },
];

export const metadata: Metadata = buildPageMetadata({
  description: `What ${PRICES.length} ASO tools cost in December 2026: free plans, the price of 500 tracked keywords, limits, and which ones an AI agent can use over MCP.`,
  languages: buildBlogAlternates(SLUG),
  locale: "en_US",
  path: `/blog/${SLUG}`,
  title: `Best ASO tools in 2026: ${PRICES.length} compared by price`,
});

interface McpRow {
  cost: string;
  href: string;
  runs: string;
  tool: string;
  writes: string;
}

/**
 * From servers that only read to servers that can change a listing. The link
 * goes to the page about the server, the price can be on the pricing page.
 */
const MCP_SERVERS: McpRow[] = [
  {
    cost: "In every ASO plan, from $99: 100 credits per user a day",
    href: "https://www.apptweak.com/en/mcp",
    runs: "Hosted",
    tool: "AppTweak",
    writes: "Nothing in the stores, it reads and drafts",
  },
  {
    cost: "In every plan: 300 credits a month for free, 15,000 for $39 (AI only), 2,000 for $59",
    href: "https://asodesk.com/mcp",
    runs: "Hosted",
    tool: "Asodesk",
    writes: "Nothing, read-only",
  },
  {
    cost: "Needs a separate API plan, no public price",
    href: "https://docs.mobileaction.co/mcp/what-is-mcp",
    runs: "Hosted",
    tool: "MobileAction",
    writes: "Nothing, read-only",
  },
  {
    cost: "From Indie, $39 per seat, with 10,000 credits a month, in beta",
    href: "https://aso.dev/tools/mcp/",
    runs: "Hosted",
    tool: "ASO.dev Data MCP",
    writes: "Only keyword lists in ASO.dev, and only if you allow it",
  },
  {
    cost: "$9.99, with 10,000 requests a month",
    href: "https://www.applyra.io/features/mcp-server",
    runs: "Hosted or local",
    tool: "Applyra",
    writes: "Only what you track in Applyra",
  },
  {
    cost: "$10, no fee per call",
    href: "https://asobeast.com/mcp",
    runs: "Hosted or your own server",
    tool: "AsoBeast",
    writes: "Only its own workspace, and only if you allow it",
  },
  {
    cost: "From $59, with 10,000 credits a month",
    href: "https://asomobile.net/en/api/",
    runs: "Hosted",
    tool: "ASOMobile",
    writes: "Only what you track in ASOMobile",
  },
  {
    cost: "Included, $9 billed yearly",
    href: "https://tryastro.app/docs/mcp/",
    runs: "Local, with the app open",
    tool: "Astro",
    writes: "Only what you track in Astro",
  },
  {
    cost: "Seven lookups are free, the rest needs a paid plan",
    href: "https://appdrift.co/docs/mcp",
    runs: "Local",
    tool: "AppDrift",
    writes: "Only drafts in AppDrift",
  },
  {
    cost: "$29; seven lookups work without an account",
    href: "https://trysonar.app/docs/mcp",
    runs: "Hosted or local",
    tool: "Sonar",
    writes: "Review replies on the App Store",
  },
  {
    cost: "In every plan, also the free one, with 500 credits a month; most reads cost 12. The price table lists keyword research from Essential, $179, and your tracked keywords only from Team, $599",
    href: "https://appfollow.io/mcp",
    runs: "Hosted",
    tool: "AppFollow",
    writes:
      "Review replies on both stores, after you approve them; the price table lists replies through API and MCP from Team, $599",
  },
  {
    cost: "Free for your own apps up to 1,000 requests a day; estimates for other apps need Boost, $399.99, and an add-on",
    href: "https://help.appfigures.com/en/article/appfigures-api-cli-and-mcp-access-limits-and-public-data-1seiibo/",
    runs: "Hosted",
    tool: "Appfigures",
    writes:
      "The keywords you track, and review replies on both stores from Monitor, $44.99",
  },
  {
    cost: "$9 with 15 research runs a day, $19 without that limit",
    href: "https://asostudio.app/agents",
    runs: "Hosted, or local on a Mac",
    tool: "ASO Studio",
    writes:
      "Listings, releases and ads on both stores; you approve each App Store listing change",
  },
  {
    cost: "From Pro, $29",
    href: "https://asomap.com/mcp-docs",
    runs: "Hosted",
    tool: "ASOMap",
    writes:
      "Listings, screenshots, releases and review replies; whether the assistant asks before it writes depends on its settings",
  },
  {
    cost: "From Console, $19 per seat",
    href: "https://aso.dev/metadata/mcp-server/",
    runs: "Local, with the app open",
    tool: "ASO.dev Console MCP",
    writes:
      "Review replies and media on both stores, App Store releases; texts and prices become drafts you save in the app",
  },
  {
    cost: "Included, EUR 15.99",
    href: "https://asomaster.app/docs/mcp/",
    runs: "Local, it starts the app when needed",
    tool: "ASOMaster",
    writes:
      "Listings, prices and screenshots, after you confirm in a dialog of the app",
  },
  {
    cost: "From $49 for one app",
    href: "https://applistingagent.com/agents",
    runs: "Hosted",
    tool: "App Listing Agent",
    writes: "Listings on both stores, after a person approves",
  },
  {
    cost: "100 credits a month for free, 1,000 from $12",
    href: "https://docs.appeeky.com/docs/mcp",
    runs: "Hosted",
    tool: "Appeeky",
    writes:
      "Listings, review replies and ads; approval is a setting you have to turn on",
  },
  {
    cost: "Free while in beta",
    href: `${GITHUB_URL}/blob/main/src/mcp/README.md`,
    runs: "Local",
    tool: "AppBoard (ours)",
    writes:
      "Listings and review replies on both stores, with no approval step of its own",
  },
];

const FAQ: FaqEntry[] = [
  {
    answer: `It depends on the job. For the App Store only, on a Mac, Astro costs $9 a month billed yearly and has no keyword limit. For both stores on a small budget, Applyra costs $9.99 and AsoBeast $10 a month. AppTweak, from $99, adds reports. AppFollow is built around reviews. These are the vendors' prices on ${CHECKED_ON}.`,
    question: "What is the best ASO tool?",
  },
  {
    answer:
      "Yes. App Store Connect and Google Play Console come with your developer accounts. Free plans that track keywords: AppFollow (500 keywords, seven days of history), Asodesk (200 keywords, one app, after a 7-day trial that needs a card), ASOMap (25 keywords, one app), ASOMobile (20 keywords, two apps), Applyra and AppDrift (five keywords, one app). AsoBeast is free if you host it yourself, and AppBoard is free while it is in beta.",
    question: "Are there free ASO tools?",
  },
  {
    answer:
      "The cheapest paid plans in this comparison cost between $9 and $99 a month. On monthly billing, tracking 500 keywords costs from $9.99 with Applyra to $149.99 with Appfigures. Billed yearly, ASOMaster is the cheapest at EUR 49 a year, about EUR 4 a month. AppFollow includes 500 keywords in its free plan. Sensor Tower is sold by quote.",
    question: "How much does ASO software cost?",
  },
  {
    answer:
      "Most of the tools here do. Astro covers the App Store only, and ASO.dev tracks keywords on the App Store only. Popularity and difficulty scores are mostly each vendor's own estimate, so do not compare a score from one tool with a score from another.",
    question: "Can one ASO tool cover both the App Store and Google Play?",
  },
  {
    answer:
      "Yes. ASOMaster is also a desktop app, for macOS with a Windows beta, and tracks both stores for EUR 15.99 a month or EUR 49 a year. Applyra ($9.99 a month) and AsoBeast ($10 a month) track both stores in the browser.",
    question: "Is there an alternative to Astro that supports Android?",
  },
  {
    answer:
      "One that is hosted, stores your ranks every day and has a cost per report you can work out. Applyra at $9.99 a month is the cheapest paid plan here that does this on both stores. Asodesk has a ready-made weekly brief for one app in one country. It costs up to 84 credits, the free plan includes 300 credits a month and the $39 plan 15,000. Sonar, at $29 a month, documents a weekly schedule that runs in the cloud.",
    question: "Which ASO MCP tool is worth paying for if I want weekly reports?",
  },
  {
    answer:
      "Not as an independent product. Sensor Tower announced on March 18, 2024 that it had bought data.ai, and the data.ai site is now a sign-in page with a notice about the sale. Compare Sensor Tower instead.",
    question: "Is data.ai still available?",
  },
];

function ToolLink({ href, tool }: { href: string; tool: string }): JSX.Element {
  return href.startsWith("/") ? (
    <Link href={href}>{tool}</Link>
  ) : (
    <a href={href} rel="noopener" target="_blank">
      {tool}
    </a>
  );
}

export default function Page(): JSX.Element {
  if (!article) {
    notFound();
  }

  return (
    <ArticleLayout article={article}>
      <JsonLd data={buildFaqSchema(`/blog/${SLUG}`, FAQ)} />
      <p>
        The best ASO tool is the cheapest one that does the jobs you do every
        week. This page compares {PRICES.length} tools for the App Store and
        Google Play: what they cost a month, how many keywords that buys, and
        whether an AI agent can use them over MCP.
      </p>
      <p>
        AppBoard is our own product. It is one entry, and it comes last in the
        tables. We read every price and limit on the vendor&apos;s own pages on{" "}
        {CHECKED_ON}{" "}
        and link them. We did not test how accurate
        anyone&apos;s keyword data is, so nothing here ranks the tools by data
        quality.
      </p>

      <h2>Top ASO tools by job</h2>
      <p>
        ASO tools cover up to five jobs: keyword research and rank tracking,
        editing and publishing listings, screenshots, review replies, and market
        data on rivals. Decide which of them you do every week, then read that
        row.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[40rem]">
          <thead>
            <tr>
              <th>You need</th>
              <th>Look at first</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The App Store only, on a Mac</td>
              <td>Astro</td>
              <td>$9 a month billed yearly, no limit on apps or keywords</td>
            </tr>
            <tr>
              <td>Rank monitoring on both stores for under $20 a month</td>
              <td>Applyra, AsoBeast, ASO Studio, AppDrift</td>
              <td>From $9.99 to $19.99, with room for 1,000 keywords or more</td>
            </tr>
            <tr>
              <td>Many apps</td>
              <td>ASOMaster, Applyra</td>
              <td>
                No app limit at ASOMaster, up to 100 apps under fair use at
                Applyra
              </td>
            </tr>
            <tr>
              <td>Listing edits in the same tool</td>
              <td>App Radar, ASO Studio, ASOMap, AppBoard</td>
              <td>You change the listing where you track it</td>
            </tr>
            <tr>
              <td>Review replies</td>
              <td>AppFollow</td>
              <td>A free plan with two sources and 100 replies</td>
            </tr>
            <tr>
              <td>Reports for clients</td>
              <td>AppTweak, Sonar, ASO Studio</td>
              <td>
                A reporting studio from $99, or white-label and branded client
                reports at $149 and $199
              </td>
            </tr>
            <tr>
              <td>Your own downloads and revenue</td>
              <td>Appfigures</td>
              <td>Free for five apps, email reports from $9.99 a month</td>
            </tr>
            <tr>
              <td>Downloads and revenue of rivals</td>
              <td>AppTweak, Sensor Tower</td>
              <td>
                AppTweak has a free plan with estimates for the past month,
                Sensor Tower sells by quote
              </td>
            </tr>
            <tr>
              <td>Apple Ads</td>
              <td>MobileAction, SplitMetrics Acquire</td>
              <td>Both manage campaigns on a free plan</td>
            </tr>
            <tr>
              <td>A weekly report written by an AI agent</td>
              <td>Applyra, Asodesk, Sonar</td>
              <td>
                <a href="#mcp-weekly-reports">Hosted MCP servers</a> with a
                known cost per report
              </td>
            </tr>
            <tr>
              <td>Rank data through an API</td>
              <td>Applyra, AsoBeast</td>
              <td>The API is part of the $9.99 and $10 plans</td>
            </tr>
            <tr>
              <td>Screenshots only</td>
              <td>LaunchShots, Mokbi, the AppBoard editor</td>
              <td>
                Free to design in the browser; Mokbi charges when you export more
                than one panel
              </td>
            </tr>
            <tr>
              <td>No budget</td>
              <td>The store consoles and one free plan</td>
              <td>
                <a href="#without-paying">What you can do without paying</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>ASO tool prices and keyword limits</h2>
      <p>
        Prices are per month on monthly billing, cheapest paid plan first, as
        listed on {CHECKED_ON}. Local tax can come on top. Read the third column
        first: many entry plans stop at 500 keywords, so it shows what you pay
        once your list is real. Every tool covers the App Store and Google Play
        unless the row says otherwise.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[44rem]">
          <thead>
            <tr>
              <th>Tool</th>
              <th>Cheapest paid plan</th>
              <th>500 tracked keywords</th>
              <th>Without paying</th>
            </tr>
          </thead>
          <tbody>
            {PRICES.map((row) => (
              <tr key={row.tool}>
                <td>
                  <ToolLink href={row.href} tool={row.tool} />
                </td>
                <td>{row.entryPlan}</td>
                <td>{row.keywords500}</td>
                <td>{row.withoutPaying}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Paying for a year is cheaper almost everywhere. AppTweak Essential drops
        from $99 to $79 a month, MobileAction Basic from $69 to $59, App Radar
        Essentials from 69 to 58 euros and AppFollow ASO from $29 to $19.
      </p>
      <p>
        Quotas are not counted the same way. App Radar counts keywords across
        all your apps and countries, and counts an app on both stores as two
        apps. AsoBeast counts one phrase in five countries as five. Ask the
        vendor before you compare two numbers.
      </p>

      <h2>What each tool is good at</h2>

      <h3>AppTweak</h3>
      <p>
        AppTweak fits teams that have to report on ASO. Essential includes a
        reporting studio and search volume history for Apple and Google Play,
        with six months of history and one seat. Grow, at $359 a month, adds
        installs per keyword and alerts by Slack and email. Expand, at $659, goes
        back two years. Download and revenue estimates for the past month are in
        a free plan of their own.
      </p>
      <p>
        Is it better value than the others? For about 500 keywords you pay $59
        at ASOMobile, $69 at MobileAction, 69 euros at App Radar, $99 at
        AppTweak and $149.99 at Appfigures. The AppTweak price makes sense if
        you use the reports. For rank tracking alone there are cheaper plans.
      </p>

      <h3>App Radar</h3>
      <p>
        App Radar, which belongs to SplitMetrics, puts keyword tracking, listing
        edits and review replies in one tool. One app in one store counts as one
        app, so a product on iOS and Android fills both slots of Essentials. API
        access is an add-on from 199 euros a month, listed for the two bigger
        plans and not for Essentials.
      </p>

      <h3>Appfigures</h3>
      <p>
        Appfigures collects your own downloads, revenue, subscriptions and ad
        spend in one dashboard, for free with up to five apps. Keywords start
        higher up: 100 on Monitor for $44.99 a month, 500 on Optimize for
        $149.99. Following competitors starts on Boost, at $399.99.
      </p>

      <h3>MobileAction</h3>
      <p>
        MobileAction is worth a look if you buy Apple Ads: its campaign tool is
        free up to $10,000 of ad spend a month. The ASO plans climb fast, from
        $15 for 100 keywords to $69 for 500 and $239 for 1,500.
      </p>

      <h3>AppFollow</h3>
      <p>
        AppFollow is built around reviews. The free plan has two sources, 100
        manual replies a month, 500 keywords and seven days of history. Review
        translation, export of reviews and a year of history start on Essential,
        at $179 a month.
      </p>

      <h3>Asodesk and ASOMobile</h3>
      <p>
        The ASO plans of both start at $59 a month, and both keep a free plan.
        Asodesk gives you 700 keywords on two apps, and has separate plans for
        review replies, from $49, and for AI access, from $39. ASOMobile gives you 500 keywords on five apps. Its free plan
        needs no card and covers two apps, 20 keywords and 100 review replies.
      </p>

      <h3>Astro, and what to use for Android</h3>
      <p>
        Astro is a Mac app for the App Store: 90+ countries, unlimited apps and
        keywords, $108 a year. It does not cover Google Play. If you also ship
        on Android, look at ASOMaster, another desktop app, or at Applyra and
        AsoBeast in the browser.
      </p>

      <h3>Applyra and AsoBeast</h3>
      <p>
        Two inexpensive trackers for both stores. Applyra has one paid plan, sold
        as unlimited. Its{" "}
        <a
          href="https://www.applyra.io/terms"
          rel="noopener"
          target="_blank"
        >
          terms
        </a>{" "}
        put fair use at up to 100 apps and 2,500 keywords. AsoBeast puts every
        feature in
        both of its plans, and its code is under AGPL-3.0, so you can host it
        yourself for free.
      </p>

      <h3>Sonar</h3>
      <p>
        Sonar sells keyword, competitor and revenue data for both stores and is
        made to be used from an AI agent. It drafts your title, subtitle and
        keyword field. You paste them into the consoles yourself.
      </p>

      <h3>ASO Studio, ASOMap and AppDrift</h3>
      <p>
        All three track keywords and publish listings. ASO Studio has a web app
        and a Mac app. Its $9 Connector plan answers questions from an AI
        assistant but does not track ranks on its own, so for tracking you need
        Indie. ASOMap also covers RuStore, and its free plan checks 25 keywords
        every three days. ASOMap and AppDrift make screenshots too.
      </p>

      <h3>ASO.dev</h3>
      <p>
        ASO.dev is a desktop app for people who spend their day in App Store
        Connect and Play Console. It handles metadata, prices, releases and bulk
        media uploads for $19 per seat. Keyword tracking needs Indie, at $39,
        and works for the App Store only.
      </p>

      <h3>Sensor Tower</h3>
      <p>
        Sensor Tower sells market data by custom quote. You buy it to see what a
        rival earns, not to improve a subtitle.
      </p>

      <h3>SplitMetrics</h3>
      <p>
        Besides App Radar, SplitMetrics sells two tools you may meet in ASO
        lists.{" "}
        <a
          href="https://splitmetrics.com/acquire/pricing/"
          rel="noopener"
          target="_blank"
        >
          Acquire
        </a>{" "}
        manages Apple Ads and is free up to $25,000 of ad spend a month.{" "}
        <a
          href="https://splitmetrics.com/optimize/"
          rel="noopener"
          target="_blank"
        >
          Optimize
        </a>{" "}
        runs A/B tests on pages that imitate your store listing, outside the
        store, and is sold through a demo.
      </p>

      <h3>LaunchShots and Mokbi</h3>
      <p>
        These two make screenshots.{" "}
        <a href="https://launchshots.app/" rel="noopener" target="_blank">
          LaunchShots
        </a>{" "}
        is free, needs no account and adds no watermark.{" "}
        <a href="https://mokbi.com/" rel="noopener" target="_blank">
          Mokbi
        </a>{" "}
        is free to design in. Unlimited exports, translation and publishing to
        both stores start at 29.99 euros a month. For the sizes each store asks
        for, see our{" "}
        <Link href="/blog/app-store-screenshot-sizes">
          list of screenshot sizes
        </Link>
        .
      </p>

      <h3>AppBoard</h3>
      <p>
        Our product. You edit and publish both listings per language, answer
        reviews, and track up to 80 keywords per market and app. Changes you
        publish from the Text &amp; keywords page are kept in a history, and you
        can bring an old value back as a draft. It is free while in beta. The{" "}
        <a href={`${APP_URL}/editor`}>screenshot editor</a> and the{" "}
        <a href={`${APP_URL}/aso-check`}>ASO check-up</a> work without an
        account.
      </p>
      <p>
        Where it is the wrong pick: it has no download or revenue estimates for
        rivals, it tracks positions within the top 50 only, and one account has
        one workspace, without invites for a team. Its code is source-available
        under the PolyForm Noncommercial License, so hosting it yourself is for
        personal and non-commercial use. If research is most of your work, buy a
        research tool.
      </p>

      <h2 id="mcp">ASO tools an AI agent can use over MCP</h2>
      <p>
        MCP is the protocol that lets Claude, ChatGPT, Cursor and other
        assistants call a tool directly. Check three things: where the server
        runs, what it can change, and what it costs. The table starts with
        servers that only read and ends with servers that can change your
        listing. It is based on the vendors&apos; own pages. We did not connect
        the servers.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[44rem]">
          <thead>
            <tr>
              <th>MCP server</th>
              <th>Runs</th>
              <th>What it can change</th>
              <th>Cost per month</th>
            </tr>
          </thead>
          <tbody>
            {MCP_SERVERS.map((row) => (
              <tr key={row.tool}>
                <td>
                  <ToolLink href={row.href} tool={row.tool} />
                </td>
                <td>{row.runs}</td>
                <td>{row.writes}</td>
                <td>{row.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Sensor Tower has{" "}
        <a
          href="https://sensortower.com/blog/introducing-the-sensor-tower-mcp-server"
          rel="noopener"
          target="_blank"
        >
          an MCP server
        </a>{" "}
        too, as an extra product for customers who qualify. SplitMetrics Acquire
        has{" "}
        <a
          href="https://splitmetrics.com/blog/introducing-splitmetrics-acquire-mcp/"
          rel="noopener"
          target="_blank"
        >
          a hosted, read-only server in beta
        </a>{" "}
        for Apple Ads data. The announcement offers it to Full Access customers,
        and the pricing page does not list it for the free Starter plan.
      </p>

      <h3 id="mcp-weekly-reports">
        Which ASO MCP tools are worth paying for if you want weekly reports?
      </h3>
      <p>
        Pay when three things are true. The tool stores your ranks every day, so
        there is a last week to compare with. The server is hosted, so a
        scheduled run works while your computer is off. And you can work out
        what one report costs.
      </p>
      <ul>
        <li>
          <strong>Applyra, $9.99 a month.</strong> The cheapest paid plan here
          that meets all three on both stores. Claude and ChatGPT sign in
          without a key, and you get 10,000 requests a month. AsoBeast costs $10
          and charges nothing per call, but it connects with a token, so use a
          client where you can set one.
        </li>
        <li>
          <strong>Asodesk, free or from $39 a month.</strong> It has a
          ready-made weekly brief for one app in one country that costs up to 84
          credits. The 300 credits of the free plan cover three of those a month,
          so not every week. The AI-only plan for $39 has 15,000 credits.
        </li>
        <li>
          <strong>Sonar, $29 a month.</strong> Its docs contain a weekly review
          prompt and the steps to schedule it in the cloud. The plan covers 10
          apps.
        </li>
        <li>
          <strong>AppTweak, if you already pay for it.</strong> The server is
          part of the plan. On Essential it stops after 100 credits and starts
          again when they reset, 24 hours later.
        </li>
        <li>
          <strong>AppFollow, if the report is about reviews.</strong> It works
          on the free plan, which shows the last 50 reviews and seven days of
          history, so do not skip a week.
        </li>
        <li>
          <strong>ASO.dev, if you only need the App Store.</strong> Its Data MCP
          is hosted and comes with Indie, $39 per seat, with 30 days of rank
          history. It is in beta.
        </li>
        <li>
          <strong>Appfigures, if the report is about your own sales.</strong>{" "}
          Reading downloads and revenue of your own apps adds no data cost.
        </li>
      </ul>
      <p>
        For this job, skip the servers that run on your computer. Astro,
        ASOMaster, AppDrift and AppBoard answer only while it is on.
        And if a fixed summary by email is enough, try the email reports of the
        tool you have first. You may not need an agent for it.
      </p>

      <h3>Before you connect a server that can publish</h3>
      <ul>
        <li>
          Start with read access. Research and reports need nothing more.
        </li>
        <li>
          Look for a preview and an approval step, and keep your assistant set
          to ask before every call that writes.
        </li>
        <li>
          Reviews are text from strangers. An agent that can publish must not
          follow instructions it finds in a review.
        </li>
      </ul>
      <p>
        This goes for our server too. It has 34 tools, runs on your computer
        over STDIO, and publishes to both stores as soon as the agent calls the
        tool. There is no hosted version.
      </p>

      <h2>How ASO tools charge</h2>
      <ul>
        <li>
          <strong>By apps and keywords</strong>, like most tools here. If every
          country counts, 100 phrases in five countries are 500 keywords. That
          is the whole quota of AppTweak Essential, App Radar Essentials,
          ASOMobile Indie or MobileAction Basic, and the next plan costs 2 to
          3.6 times as much.
        </li>
        <li>
          <strong>At a flat price.</strong> Astro and ASOMaster set no keyword
          limit. Applyra has a fair use limit of 2,500.
        </li>
        <li>
          <strong>Per seat.</strong> ASO.dev charges for each person. The
          AppTweak ASO plans with a public price include one seat.
        </li>
        <li>
          <strong>By credits.</strong> API and MCP calls often draw on a
          separate allowance. Look up the price of the calls you would make
          every week.
        </li>
        <li>
          <strong>By quote.</strong> Sensor Tower, and the enterprise plans of
          other vendors.
        </li>
      </ul>
      <p>
        So count your own list first: apps, times countries, times phrases per
        country. Then price the plan that number lands in, not the first plan on
        the page.
      </p>

      <h2 id="without-paying">What you can do without a paid tool</h2>
      <ul>
        <li>
          <a
            href="https://developer.apple.com/app-store-connect/analytics/"
            rel="noopener"
            target="_blank"
          >
            Analytics in App Store Connect
          </a>{" "}
          shows impressions, downloads and conversion rate by source, App Store
          search included.{" "}
          <a
            href="https://developer.apple.com/app-store/product-page-optimization/"
            rel="noopener"
            target="_blank"
          >
            Product page optimization
          </a>{" "}
          tests up to three alternative versions of your icon, screenshots and
          previews.
        </li>
        <li>
          <a
            href="https://support.google.com/googleplay/android-developer/answer/12053285?hl=en"
            rel="noopener"
            target="_blank"
          >
            Store listing experiments
          </a>{" "}
          in Play Console test the icon, feature graphic and screenshots. A
          localized experiment can test the descriptions too.
        </li>
        <li>
          <a
            href="https://ads.apple.com/app-store/best-practices/keywords"
            rel="noopener"
            target="_blank"
          >
            Apple Ads
          </a>{" "}
          shows how popular a keyword is in App Store search, and Search Match
          finds search terms for you. You pay for taps, so set a small budget.
        </li>
        <li>
          <a
            href="https://support.google.com/google-ads/answer/7337243?hl=en"
            rel="noopener"
            target="_blank"
          >
            Google Keyword Planner
          </a>{" "}
          estimates monthly searches on Google. Its help page says nothing about
          Google Play, so treat it as a hint. You have to enter billing details
          first.
        </li>
        <li>
          Our <a href={`${APP_URL}/aso-check`}>free ASO check-up</a> covers the
          App Store and Google Play in 30 storefronts and gives you a report
          link that we keep for 365 days. You get two check-ups a day without an
          account. Its scores are sent to us.
        </li>
        <li>
          Free plans that track ranks: AppFollow (500 keywords, seven days of
          history), Asodesk (200, after a 7-day trial that needs a card), ASOMap
          (25), ASOMobile (20), Applyra and AppDrift (5 each).
        </li>
      </ul>
      <p>
        Your position for a phrase over time is what you pay a tracker for. Our{" "}
        <Link href="/blog/keyword-research-for-apps">
          keyword research workflow for apps
        </Link>{" "}
        shows how far you get without one.
      </p>

      <h2>Names that are out of date</h2>
      <ul>
        <li>
          <strong>data.ai</strong>, once called App Annie, belongs to Sensor
          Tower, which{" "}
          <a
            href="https://www.prnewswire.com/news-releases/sensor-tower-acquires-market-intelligence-platform-dataai-302090806.html"
            rel="noopener"
            target="_blank"
          >
            announced the purchase on March 18, 2024
          </a>
          . The data.ai site is now a sign-in page with a notice about the sale.
        </li>
        <li>
          <strong>Checkaso</strong>: its domain, checkaso.io, did not resolve
          when we checked.
        </li>
      </ul>

      <h2>Before you subscribe</h2>
      <p>
        Take one trial at a time and test it on something you can check. Pick
        three phrases you already rank for, search for them on a phone set to
        that country&apos;s store, and compare the positions. If they are far
        off, do not pay for the numbers you cannot check.
      </p>
      <p>
        Then make sure you can export your keyword list, and that the tool knows
        the fields of both stores. Apple has a{" "}
        <a
          href="https://developer.apple.com/app-store/search/"
          rel="noopener"
          target="_blank"
        >
          keyword field of 100 characters
        </a>{" "}
        (its{" "}
        <a
          href="https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information"
          rel="noopener"
          target="_blank"
        >
          App Store Connect reference
        </a>{" "}
        says 100 bytes), Google Play has none. We list the differences in{" "}
        <Link href="/blog/app-store-vs-google-play-metadata">
          App Store vs Google Play metadata
        </Link>
        .
      </p>
      <p>
        If nobody on your team will open the dashboard every week, a person may
        be the better purchase. See{" "}
        <Link href="/blog/app-store-optimization-services">
          what ASO services cost
        </Link>{" "}
        and when they pay off.
      </p>

      <h2>Frequently asked questions</h2>
      {FAQ.map((entry) => (
        <div key={entry.question}>
          <h3>{entry.question}</h3>
          <p>{entry.answer}</p>
        </div>
      ))}

      <p>
        AppBoard is free while it is in beta. The{" "}
        <Link href="/pricing">pricing page</Link> shows the plans we have in
        mind, and the <Link href="/docs/research">research guide</Link> lists
        its limits.
      </p>
    </ArticleLayout>
  );
}
