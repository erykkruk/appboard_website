import { Footer, Header } from "@/components/layout";
import {
  CtaSection,
  PRICING_FAQ,
  PricingFaqSection,
  PricingTiersSection,
} from "@/components/sections";
import { JsonLd } from "@/components/ui";
import { buildFaqSchema } from "@/lib/schema";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const PRICING_DESCRIPTION =
  "AppBoard is free during the beta, no credit card. See the planned Free, Pro and Team plans for App Store and Google Play listings, ASO research and AI.";

export const metadata: Metadata = buildPageMetadata({
  description: PRICING_DESCRIPTION,
  languages: buildAlternates("/pricing"),
  path: "/pricing",
  title: "ASO tool pricing: free during the beta",
});

export default function PricingPage(): JSX.Element {
  return (
    <>
      <JsonLd data={buildFaqSchema("/pricing", PRICING_FAQ)} />
      <Header />
      <main className="relative w-full flex-1">
        <section className="px-4 pb-14 pt-20 text-center sm:px-6 sm:pt-28">
          <div className="mx-auto max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent-bright">
              Pricing
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Simple plans for every stage
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              From your first app to a full portfolio - start free today and grow
              into the plan that fits your team.
            </p>
          </div>
        </section>
        <PricingTiersSection />
        <PricingFaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
