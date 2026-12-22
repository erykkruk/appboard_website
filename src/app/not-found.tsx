import Link from "next/link";

import { Footer, Header } from "@/components/layout";
import { Eyebrow } from "@/components/ui";
import { getChrome } from "@/lib/i18n/dictionaries";
import { DEFAULT_LOCALE } from "@/lib/i18n/locales";
import { SITE_PAGES } from "@/lib/site-pages";

import type { Metadata } from "next";
import type { JSX } from "react";

export const metadata: Metadata = {
  // Next.js adds noindex to every 404 on its own. Without null here the
  // "index, follow" of the root layout would end up next to it.
  robots: null,
  title: "Page not found",
};

interface Destination {
  description: string;
  href: string;
  title: string;
}

const DESTINATIONS: Destination[] = [
  ...getChrome(DEFAULT_LOCALE).freeTools.items.map((tool) => ({
    description: tool.description,
    href: tool.href,
    title: tool.label,
  })),
  ...["/docs", "/blog", "/"]
    .flatMap((path) => SITE_PAGES.filter((page) => page.path === path))
    .map((page) => ({
      description: page.description,
      href: page.path,
      title: page.title,
    })),
];

export default function NotFound(): JSX.Element {
  return (
    <>
      <Header />
      <main className="relative w-full flex-1">
        <section className="px-4 pb-10 pt-20 sm:px-6 sm:pt-28">
          <div className="mx-auto max-w-3xl">
            <Eyebrow>404</Eyebrow>
            <h1 className="display mt-4 text-5xl text-foreground sm:text-6xl">
              There is no page at this address
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              The link may be old or mistyped. The free tools work without an
              account, and the guides and articles are open to everyone.
            </p>
          </div>
        </section>
        <section className="px-4 pb-24 sm:px-6">
          <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            {DESTINATIONS.map((destination) => (
              <li key={destination.href}>
                <Link
                  className="flex h-full flex-col rounded-2xl border border-line bg-panel/40 p-6 transition-colors hover:border-accent/60 hover:bg-panel/70"
                  href={destination.href}
                >
                  <span className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                    {destination.title}
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">
                    {destination.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
