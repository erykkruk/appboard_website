import { DocsLayout } from "@/components/layout/docs-layout";
import { ScreenshotFrame } from "@/components/ui";
import { getDocPage } from "@/lib/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "publishing";
const page = getDocPage(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  path: `/docs/${SLUG}`,
  title: "Publishing to the App Store and Google Play",
});

export default function PublishingPage(): JSX.Element {
  return (
    <DocsLayout slug={SLUG}>
      <p>
        Publishing is the deliberate step that pushes your text drafts to the
        store. Until you publish, the listing texts you edit stay local to
        AppBoard. Screenshots are different: an upload goes to the store right
        away, see <a href="/docs/screenshots">Screenshots &amp; graphics</a>.
      </p>
      <p>
        Names and descriptions of in-app products and subscriptions, the copyright
        line and the App Review details have no draft: they go to the store when
        AppBoard saves them.
      </p>

      <ScreenshotFrame
        alt="AppBoard publish page showing pending changes and push options per store"
        src="/images/panel/app-publish.png"
      />

      <h2>Review pending changes</h2>
      <p>
        The publish page lists every pending change per field and per language,
        so you can see exactly what will be sent before you commit. Changes that
        match the live store value aren&apos;t listed - only real differences show
        up.
      </p>

      <h2>Google Play</h2>
      <p>
        For Play apps you can:
      </p>
      <ul>
        <li>
          <strong>Push as draft</strong> - save the changes in the Play Console
          without sending them for review, so you can send them from there. Google
          does not accept this for every app: when it refuses, the changes go to
          review right away. If they must not go live as soon as Google approves
          them, turn on managed publishing in the Play Console before you push.
        </li>
        <li>
          <strong>Send changes for review</strong> - submit the update to
          Google.
        </li>
      </ul>
      <p>
        Whether an approved change goes live immediately or waits is governed by
        managed publishing in your Play Console (off: it goes live automatically,
        on: it waits until you publish it there), not by AppBoard.
      </p>

      <h2>App Store</h2>
      <p>
        For App Store apps, AppBoard pushes the version localizations for your
        changed languages back to App Store Connect. A dedicated action lets you
        publish every dirty version localization at once when you&apos;re working
        across many locales.
      </p>

      <h2>Batch publishing</h2>
      <p>
        When you push several items together, AppBoard runs them as a batch and
        returns a <strong>per-item report</strong>{" "}
        - each language shows whether it succeeded or failed, so a single rejected item
        doesn&apos;t leave you guessing about the rest.
      </p>

      <blockquote>
        <p>
          <strong>Heads up:</strong> publishing sends data to the live store.
          Review the pending-changes list first, and remember that what happens
          after Google approves depends on your Play Console publishing mode.
        </p>
      </blockquote>

      <h2>After publishing</h2>
      <p>
        Texts you edit on the Text &amp; keywords page are recorded when you
        publish them. Head to{" "}
        <a href="/docs/history-and-rollback">History &amp; rollback</a> to see the
        before/after diff for each field and language, and to bring an old value
        back as a draft. Screenshots and texts you edit on the page of an App
        Store version are not recorded, so keep your own copy of those.
      </p>
    </DocsLayout>
  );
}
