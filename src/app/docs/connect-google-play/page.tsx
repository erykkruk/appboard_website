import { DocsLayout } from "@/components/layout/docs-layout";
import { getDocPage } from "@/lib/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "connect-google-play";
const page = getDocPage(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  path: `/docs/${SLUG}`,
  title: page?.title,
});

export default function ConnectGooglePlayPage(): JSX.Element {
  return (
    <DocsLayout slug={SLUG}>
      <p>
        AppBoard connects to Google Play through a service account that you
        invite into your Play Console. The service account&apos;s JSON key is the
        credential AppBoard uses to read and update your listings.
      </p>

      <h2>Create and invite the service account</h2>
      <ol>
        <li>
          In a Google Cloud project, enable the Google Play Developer API and
          the Google Play Developer Reporting API. AppBoard finds your apps
          through the second one. Then create a service account and generate a{" "}
          <strong>JSON key</strong> for it.
        </li>
        <li>
          In the Play Console, under <strong>Users and permissions</strong>,
          invite the service account&apos;s email and grant it View app
          information, Manage store presence and, if you want to read and
          answer reviews in AppBoard, Reply to reviews.
        </li>
        <li>
          Start a new Google Play connection in AppBoard and upload the JSON key.
          It is <a href="/docs/security">encrypted</a> before it is stored.
        </li>
      </ol>
      <p>
        When the connection is ready, open each app and press Sync All to load its
        texts. When it finishes, press it once more to load the screenshots of
        every language. Do this before you open Text &amp; keywords.
      </p>

      <h2>Register draft apps manually</h2>
      <p>
        AppBoard finds your apps through the Google Play Developer Reporting API.
        That API does not list draft apps that have had no release yet, so they
        won&apos;t import automatically.
      </p>
      <p>
        For those, AppBoard supports <strong>manual package registration</strong>.
        First upload an app bundle for the app in the Play Console, because
        Google&apos;s API works only with apps that already have an uploaded
        build. Then add the app&apos;s package name yourself and check that the app
        appears on the dashboard. The apps already imported stay. From then on AppBoard no longer looks for new apps on this
        connection, so add every later app by package name too.
      </p>

      <h2>Full re-import</h2>
      <p>
        If your local apps have drifted from what&apos;s on the account - stale
        entries, a reorganized console, or a fresh start - run a{" "}
        <strong>full re-import</strong>. AppBoard wipes the locally stored apps
        for that store and fetches the list of apps again. Then open each app and
        press Sync All to load its texts. When it finishes, press it once more to
        load the screenshots of every language. Do this before you open Text &amp;
        keywords.
      </p>
      <p>
        If you only changed something in the Play Console, press Sync All in the
        app instead. In a language you have already edited in AppBoard, the editor
        keeps your text, so press &quot;store version&quot; next to the field on
        Text &amp; keywords to take the new one. For which screenshots are live and
        in what order, go by the Play Console.
      </p>

      <blockquote>
        <p>
          <strong>Heads up:</strong> a full re-import deletes the local apps for
          that store before it fetches them again. Everything that exists only in
          AppBoard goes with them and cannot be restored: unpublished drafts, the
          change history, tracked keywords with their position history, editor
          scenes, ASO profiles and the place of the apps in app groups.
        </p>
        <p>
          Package names you registered by hand stay saved with the connection.
          While there are any, the re-import brings back only those apps, so
          register your other apps by package name first.
        </p>
      </blockquote>

      <h2>Publishing to Play</h2>
      <p>
        When you <a href="/docs/publishing">publish</a>, AppBoard can push your
        changes as a draft or send them for review. When Google does not accept a
        draft for your app, the changes go to review right away. What happens after Google
        approves them is set in the Play Console: with managed publishing off they
        go live automatically, with it on they wait until you publish them there.
      </p>
    </DocsLayout>
  );
}
