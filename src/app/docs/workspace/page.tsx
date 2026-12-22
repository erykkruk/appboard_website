import { DocsLayout } from "@/components/layout/docs-layout";
import { getDocPage } from "@/lib/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "workspace";
const page = getDocPage(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  path: `/docs/${SLUG}`,
  title: page?.title,
});

export default function WorkspacePage(): JSX.Element {
  return (
    <DocsLayout slug={SLUG}>
      <p>
        A workspace is the boundary around everything you manage in AppBoard - its
        apps, store connections, credentials, and settings. This page covers the
        controls that sit at the workspace level.
      </p>

      <h2>One workspace per account</h2>
      <p>
        Your workspace is created when you sign up, and it holds every app you
        add from both stores. Each account has its own workspace with its own
        settings and, if you turn it on, its own{" "}
        <a href="/docs/security">vault</a> - data never crosses between accounts.
      </p>

      <h2>Feature flags</h2>
      <p>
        Modules can be toggled per workspace with feature flags, so you can turn
        off parts of AppBoard a given workspace doesn&apos;t need - for example
        hiding Research or the AI assistant. Some features depend on others: when
        you disable a prerequisite, the features that rely on it switch off too.
      </p>

      <h2>App groups</h2>
      <p>
        Most products ship on both platforms. App groups link the Android and iOS
        variants of the same app so you can see and manage them as one product
        instead of two disconnected listings.
      </p>

      <h2>Purchases and subscriptions</h2>
      <p>
        AppBoard surfaces an overview of your in-app purchases and subscriptions
        alongside your listings, so pricing and product catalog live next to the
        metadata you&apos;re optimizing.
      </p>

      <h2>Ratings and compliance</h2>
      <p>
        For App Store apps you can edit the age rating here and send it to App
        Store Connect. Treat a privacy declaration you fill in here as your own
        copy: enter the answers in App Store Connect and, for Google Play, in the
        Data safety form of the Play Console. The content rating for Google Play is
        set in the Play Console too.
      </p>

      <h2>Settings</h2>
      <p>
        Workspace settings are where you add your{" "}
        <a href="/docs/ai-assistant">OpenRouter API key</a> for AI features and
        manage the other per-workspace configuration. Combined with feature flags
        and the vault, settings let each workspace run exactly the surface area it
        needs.
      </p>
    </DocsLayout>
  );
}
