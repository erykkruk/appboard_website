import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/layout/article-layout";
import { getArticle } from "@/lib/blog";
import { APP_URL, buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "app-screenshots-that-convert";
const article = getArticle(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description:
    "App Store and Google Play screenshot specs for 2026, plus how to order and caption your screenshots so the first two frames do most of the selling.",
  path: `/blog/${SLUG}`,
  title: "App screenshots that convert",
});

export default function Page(): JSX.Element {
  if (!article) {
    notFound();
  }

  return (
    <ArticleLayout article={article}>
      <p>
        Screenshots sell your app better than any sentence you write. The first
        ones already show up in App Store search, before anybody has opened your
        page or read a word of your description. Yet screenshots are usually an
        afterthought - a few raw captures with no caption, in whatever order the
        export tool spat them out. Fixing that is one of the highest-return
        things you can do to a listing.
      </p>
      <p>
        Let us get the specs out of the way first, then talk about the part that
        actually moves conversion: order and message.
      </p>

      <h2>The specs (2026)</h2>
      <table>
        <thead>
          <tr>
            <th>Spec</th>
            <th>App Store</th>
            <th>Google Play</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Max screenshots</td>
            <td>10 per device</td>
            <td>8 per type</td>
          </tr>
          <tr>
            <td>Phone size, portrait</td>
            <td>
              6.9&Prime;: 1260&times;2736, 1290&times;2796 or 1320&times;2868
            </td>
            <td>320 to 3840px per side, long side up to 2.3&times; the short</td>
          </tr>
          <tr>
            <td>Foldable phones</td>
            <td>
              iPhone Duo: 1398&times;2034 and 2007&times;2853, required starting
              in April 2027
            </td>
            <td>Own section, 3 to 8 screenshots</td>
          </tr>
          <tr>
            <td>Feature graphic</td>
            <td>-</td>
            <td>1024&times;500 (required)</td>
          </tr>
          <tr>
            <td>Icon</td>
            <td>1024&times;1024 (in build)</td>
            <td>512&times;512</td>
          </tr>
          <tr>
            <td>Localization</td>
            <td>Per language</td>
            <td>Per language</td>
          </tr>
        </tbody>
      </table>
      <p>
        A few things people trip on. The App Store takes only the exact pixel
        sizes on{" "}
        <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications">
          Apple&apos;s list
        </a>
        , and it scales the 6.9&Prime; set down for smaller iPhones. iPhone Duo
        needs its own set. Google Play&apos;s{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/9866151?hl=en">
          feature graphic is mandatory
        </a>
        , so do not forget it. Google also shows it in app recommendations and
        ads, and as the cover of your preview video. The App Store has no
        required counterpart. The closest match is the{" "}
        <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications">
          optional product page header
        </a>
        , shown on iOS 27 and iPadOS 27 or later. All other devices are in our{" "}
        <Link href="/blog/app-store-screenshot-sizes">
          list of screenshot sizes for both stores
        </Link>
        , and the foldable has{" "}
        <Link href="/blog/iphone-duo-app-store-screenshots">its own guide</Link>.
      </p>
      <p>
        Both stores accept fewer than the maximum, but giving them only two or
        three when competitors show eight looks thin.
      </p>

      <h2>The first two frames are the ad</h2>
      <p>
        Assume the majority of viewers see only your first screenshots. In App
        Store search{" "}
        <a href="https://developer.apple.com/app-store/asset-best-practices/">
          up to three are visible
        </a>
        , depending on their orientation, and many people never look further.
        Everything after that is for the minority who are already interested. So
        your two strongest ideas go first, not your onboarding flow and not your
        settings screen, and frame three has to hold up in search too.
      </p>
      <p>
        Frame one should answer &quot;what is this and why should I care?&quot;
        in a single glance: your core value, shown in the app, with a short
        caption. Frame two builds on it with the next most compelling thing.
        Everything else is supporting evidence.
      </p>

      <h3>Caption every frame</h3>
      <p>
        A bare screenshot makes the viewer do the work of figuring out what they
        are looking at. A short caption does it for them. Keep captions to a few
        words - a benefit, not a UI label. &quot;See your strength trend over
        months&quot; beats a raw chart with no context; &quot;Analytics
        Screen&quot; is worse than nothing.
      </p>
      <table>
        <thead>
          <tr>
            <th>Weak caption</th>
            <th>Strong caption</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Home screen</td>
            <td>Log a workout in two taps</td>
          </tr>
          <tr>
            <td>Statistics</td>
            <td>Watch your PRs climb over time</td>
          </tr>
          <tr>
            <td>Settings</td>
            <td>Your data stays on your device</td>
          </tr>
        </tbody>
      </table>

      <h2>Order tells a story</h2>
      <p>
        Think of the sequence as a short pitch, not a gallery. A reliable order:
      </p>
      <ol>
        <li>
          <strong>The core value</strong> - the one thing your app is best at.
        </li>
        <li>
          <strong>The second hook</strong> - the next reason to care.
        </li>
        <li>
          <strong>Depth</strong> - a feature that shows the app is serious.
        </li>
        <li>
          <strong>Proof or trust</strong> - privacy, an integration people
          recognize, a feature a skeptic can check.
        </li>
        <li>
          <strong>The close</strong>{" "}
          - one more real feature or a short summary
          of the benefit. Do not spend a frame on &quot;Download now&quot;: Apple
          and Google both advise against calls to action in screenshots.
        </li>
      </ol>
      <p>
        You do not need all ten slots. Five or six strong, ordered frames beat
        ten random ones. Every extra frame that does not earn its place just
        dilutes the story.
      </p>

      <h2>Show the real app</h2>
      <p>
        Heavily stylized frames that hide the actual interface are both a
        conversion risk and a rejection risk. If your screenshots look nothing
        like the app, install-to-retention suffers because expectations were set
        wrong - and both stores can reject screenshots that misrepresent the
        product. Frame the real UI attractively: a device bezel, a clean
        background, a caption. Do not fake a UI that does not exist. Google
        advises against device frames and user testimonials in Play screenshots,
        so use plain UI with a short caption there.
      </p>

      <h2>Localize the images, not just the store text</h2>
      <p>
        If your captions are baked into the images - and they usually are - every
        localized listing needs its own screenshot set with translated captions.
        Upload English captions to your Japanese listing and that is exactly what
        Japanese users see. Managing separate screenshot sets per language and
        per device is tedious enough that it gets skipped. AppBoard{" "}
        <Link href="/docs/screenshots">
          shows them per language and device
        </Link>{" "}
        next to the sizes the store expects, and the free{" "}
        <a href={`${APP_URL}/editor`}>screenshot editor</a> exports at
        accepted iPhone, iPhone Duo and iPad sizes. Its PNG has an alpha channel,
        which both stores refuse, so remove it before you upload the file
        yourself.
      </p>

      <h2>Do not forget the preview video</h2>
      <p>
        Both stores support a short video above your screenshots, and it plays a
        different role than a static frame. The App Store allows up to three app
        preview videos (15-30 seconds) that autoplay, muted, right in
        search results - so the first few seconds have to make sense without
        sound. Google Play takes a promo video via a YouTube link that sits with
        your feature graphic. A video is not mandatory and a weak one hurts more
        than no video, so only ship one if it genuinely shows the app in motion
        doing something a screenshot cannot. If your app is mostly static
        screens, spend the effort on stronger frames instead.
      </p>
      <p>
        Whatever you ship, treat visuals as an experiment, not a one-time task.
        Change the first frame, wait a couple of weeks, and watch whether your
        install rate moves. Both stores have a free tool for that:{" "}
        <a href="https://developer.apple.com/app-store/product-page-optimization/">
          Product Page Optimization
        </a>{" "}
        on the App Store and{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/12053285?hl=en">
          store listing experiments
        </a>{" "}
        on Google Play.
      </p>

      <h2>A test you can run today</h2>
      <p>
        Show a friend who has never seen your app just the first two screenshots,
        for three seconds, then hide them. Ask what the app does and who it is
        for. If they can answer, your frames are working. If they hesitate, fix
        those two before you touch anything else.
      </p>
    </ArticleLayout>
  );
}
