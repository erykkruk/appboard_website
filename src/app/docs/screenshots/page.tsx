import Link from "next/link";

import { DocsLayout } from "@/components/layout/docs-layout";
import { ScreenshotFrame } from "@/components/ui";
import { getDocPage } from "@/lib/docs";
import { buildAlternates } from "@/lib/i18n/routes";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "screenshots";
const page = getDocPage(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description: page?.description ?? "",
  languages: buildAlternates(`/docs/${SLUG}`),
  path: `/docs/${SLUG}`,
  title: page?.title,
});

export default function ScreenshotsPage(): JSX.Element {
  return (
    <DocsLayout slug={SLUG}>
      <p>
        Store screenshots are organized by device type and language. The App
        Store takes only exact pixel sizes, Google Play accepts a range. AppBoard
        shows the requirements inline and includes an editor that exports at the
        right size.
      </p>

      <ScreenshotFrame
        alt="AppBoard screenshot manager grouped by device type and language with a built-in editor"
        src="/images/panel/app-screenshots-en.png"
      />

      <h2>Device types and languages</h2>
      <p>
        Screenshots are grouped per device and per language. On Google Play that
        means phone plus 7-inch and 10-inch tablet sets; on the App Store it
        means iPhone (6.5-inch), iPhone Duo and iPad (12.9 and 13-inch). The
        outer and the inner display of iPhone Duo share one set of up to 10
        screenshots. Switch language to manage localized screenshot sets
        independently.
      </p>

      <h2>Size requirements</h2>
      <p>
        Each slot shows the exact pixel dimensions it expects. A few fixed
        graphics you&apos;ll come across:
      </p>
      <table>
        <thead>
          <tr>
            <th>Asset</th>
            <th>Dimensions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Google Play app icon</td>
            <td>512 × 512</td>
          </tr>
          <tr>
            <td>Google Play feature graphic</td>
            <td>1024 × 500</td>
          </tr>
          <tr>
            <td>Device screenshots</td>
            <td>Per-device pixel sizes shown in each slot</td>
          </tr>
        </tbody>
      </table>

      <h2>The built-in editor</h2>
      <p>
        The screenshot editor composes full store graphics in the browser: pick a
        background (solid or gradient), drop your app screenshot into a device
        frame - iPhone, iPhone Duo, iPad or Android - position and rotate it, and
        add headline text on top. Scenes are saved per language and device, and
        export happens at the exact canonical dimensions for the selected device
        type, so the store won&apos;t bounce your upload for a size mismatch.
      </p>
      <p>
        A PNG you download from the editor has an alpha channel, although every
        pixel in it is opaque. When you upload through AppBoard, the panel removes
        the channel for you. Remove it yourself if you upload the file in App
        Store Connect or the Play Console.
      </p>

      <ScreenshotFrame
        alt="AppBoard screenshot editor with a layered scene: gradient background, Android device frame, headline text, and export at exact dimensions"
        src="/images/panel/editor.png"
      />

      <h3>Language variants</h3>
      <p>
        A scene isn&apos;t tied to one locale. Use language variants to
        regenerate the same composition for every language you ship - same
        layout, translated headline - without redesigning anything.
      </p>

      <h2>Panorama splitting</h2>
      <p>
        For the panoramic listing effect, upload one wide image and AppBoard
        slices it vertically into 2-10 equal parts, uploading each part as a
        consecutive screenshot. Google Play takes at most 8 screenshots per
        device type, so use no more than 8 parts there. Frame the crop and zoom
        first, pick the number of parts, and the split preview shows exactly
        where the cuts land.
      </p>

      <ScreenshotFrame
        alt="Split Panorama dialog slicing one wide image into three consecutive store screenshots with dashed cut lines"
        src="/images/panel/panorama.png"
      />

      <h2>Pixel-perfect crop</h2>
      <p>
        The crop tool opens for the images you upload. For the App Store it is
        locked to the target device&apos;s aspect ratio in portrait or landscape.
        Zoom and position, and the upload lands at one of the exact sizes Apple
        accepts for that device: iPhone (6.5-inch), both displays of iPhone Duo,
        or iPad.
      </p>
      <p>
        The crop presets follow App Store sizes. Send Google Play graphics with
        &quot;Export and upload&quot; in the editor, or upload the finished files
        in the Play Console.
      </p>

      <ScreenshotFrame
        alt="Crop Screenshot dialog with portrait and landscape presets and an exact 1242 × 2688 pixel target"
        src="/images/panel/crop.png"
      />

      <blockquote>
        <p>
          <strong>Heads up:</strong>{" "}
          the App Store rejects screenshots that
          don&apos;t match one of its sizes exactly. Use a size shown for the
          slot, or export from the editor - it already targets the exact pixels.
          All accepted sizes are in our{" "}
          <Link href="/blog/app-store-screenshot-sizes">
            list of screenshot sizes for both stores
          </Link>
          .
        </p>
      </blockquote>

      <h2>Publishing screenshots</h2>
      <p>
        Screenshots are not drafts. On the App Store, an upload, a new order, a
        copy or a delete goes right away into the version you are editing. Check,
        reorder and delete iPad screenshots in App Store Connect. On
        Google Play, an upload or a copy goes right away into your store listing.
        Reorder and delete Google Play screenshots in the Play Console. Text
        works differently and waits as a draft until you{" "}
        <a href="/docs/publishing">publish it</a>.
      </p>
    </DocsLayout>
  );
}
