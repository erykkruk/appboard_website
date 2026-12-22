import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/layout/article-layout";
import { JsonLd } from "@/components/ui";
import { buildBlogAlternates, getArticle } from "@/lib/blog";
import { buildFaqSchema } from "@/lib/schema";
import { APP_URL, buildPageMetadata } from "@/lib/seo";

import type { FaqEntry } from "@/lib/schema";
import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "app-store-screenshot-sizes";
const article = getArticle(SLUG);

/** The day the sizes were compared with Apple's and Google's pages. */
const CHECKED_ON = "December 22, 2026";

const APPLE_SPECS_URL =
  "https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications";
const GOOGLE_SPECS_URL =
  "https://support.google.com/googleplay/android-developer/answer/9866151?hl=en";

export const metadata: Metadata = buildPageMetadata({
  description: `App Store and Google Play screenshot sizes for every device, iPhone Duo included, checked on Apple's and Google's own pages on ${CHECKED_ON}.`,
  languages: buildBlogAlternates(SLUG),
  locale: "en_US",
  path: `/blog/${SLUG}`,
  title: "App Store screenshot sizes and dimensions (2026 guide)",
});

const FAQ: FaqEntry[] = [
  {
    answer:
      "For the large iPhone class, also called 6.9 inch, Apple accepts 1260 by 2736, 1290 by 2796 and 1320 by 2868 pixels in portrait. App Store Connect scales that set down for the other iPhones. iPhone Duo has its own sizes: 1398 by 2034 for the outer and 2007 by 2853 for the inner display.",
    question: "What size should App Store screenshots be in 2026?",
  },
  {
    answer:
      "No. If your interface looks the same on all sizes, Apple asks only for the highest required resolution and scales it down. An app that also runs on iPad needs a 13 inch iPad set. iPhone Duo is the exception: Apple names no scaled replacement for it, and it requires Duo screenshots starting in April 2027.",
    question: "Do I need a different screenshot for every iPhone size?",
  },
  {
    answer:
      "Google publishes a range, not fixed phone sizes. Each side must be between 320 and 3840 pixels, and the longer side can be at most 2.3 times the shorter side. For a place in its larger recommendation formats Google asks for 9:16 with at least 1080 by 1920 or 16:9 with at least 1920 by 1080.",
    question: "What size are Google Play screenshots?",
  },
  {
    answer:
      "The App Store takes 1 to 10 screenshots per device size and language. Google Play needs at least 2 screenshots to publish a listing and takes up to 8 per device type. For tablets and Chromebooks it asks for at least 4, for foldables at least 3.",
    question: "How many screenshots can I upload to each store?",
  },
  {
    answer:
      "The file is not exactly one of the sizes Apple lists for that device. One pixel is enough. Compare the size of your file with the table, export again at exactly that size, and check that you upload it to the right device. Save it without an alpha channel, because Apple does not accept one either.",
    question:
      "Why does App Store Connect say the dimensions of one or more screenshots are wrong?",
  },
  {
    answer:
      "Only with care. A JPEG of 1320 by 2868 pixels is on Apple's list and inside the 2.3:1 limit on Google's English page. But it is taller than 2:1 and not 9:16, so it does not meet what Google asks for in its larger recommendation formats. A separate export at 1080 by 1920 is the safer choice. Google Play also needs a feature graphic of 1024 by 500 pixels, which the App Store does not ask for.",
    question:
      "Can I use the same screenshots for the App Store and Google Play?",
  },
  {
    answer:
      "On Google Play, yes: the store listing is separate from your releases. On the App Store, only in part. You can upload screenshots to the Asset Library at any time, but to put them on your default product page you normally need an editable version, for example in the status Prepare for Submission. The exception is a product page optimization test: its screenshots are reviewed without a new version, and you can apply a treatment to your live page. Custom product pages can also be submitted independently of an app update.",
    question: "Can I update screenshots without releasing a new app version?",
  },
];

export default function Page(): JSX.Element {
  if (!article) {
    notFound();
  }

  return (
    <ArticleLayout article={article}>
      <JsonLd data={buildFaqSchema(`/blog/${SLUG}`, FAQ)} />
      <p>
        The short answer, if that is all you came for: export one iPhone set at{" "}
        <strong>1320 &times; 2868</strong> and, if your app runs on iPad, one set
        at <strong>2064 &times; 2752</strong>. Apple scales them down for the
        smaller devices. For Google Play, export the same designs at{" "}
        <strong>1080 &times; 1920</strong> or larger, staying under 3840 pixels
        on the long side.
      </p>
      <p>
        iPhone Duo has its own sizes, <strong>1398 &times; 2034</strong> for the
        outer and <strong>2007 &times; 2853</strong> for the inner display. They
        are optional now and required starting in April 2027. All sizes on this
        page were compared with{" "}
        <a href={APPLE_SPECS_URL}>Apple&apos;s screenshot specifications</a> and{" "}
        <a href={GOOGLE_SPECS_URL}>Google&apos;s preview asset page</a> on{" "}
        {CHECKED_ON}.
      </p>

      <h2>App Store: what Apple requires</h2>
      <p>These rules apply to every upload:</p>
      <ul>
        <li>1 to 10 screenshots per device size and language</li>
        <li>.jpeg, .jpg or .png files</li>
        <li>
          <strong>No alpha channel and no transparency</strong>
        </li>
        <li>
          Exactly one of the listed pixel sizes. iPhone and iPad sizes also work
          in landscape with the two numbers swapped, except the sizes without
          status bar: in landscape those are 1136 &times; 600 (4-inch), 960
          &times; 600 (3.5-inch), 2048 &times; 1496 and 1024 &times; 748
          (9.7-inch iPad). Use the Mac, Apple TV, Vision Pro and Apple Watch
          sizes exactly as listed.
        </li>
      </ul>

      <h3>iPhone sizes</h3>
      <p>
        Apple now names the iPhone classes after their design. We add the inch
        names, because most tools still use them.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[36rem]">
          <thead>
            <tr>
              <th>Apple&apos;s class</th>
              <th>Portrait</th>
              <th>If you leave it out</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>iPhone Duo, outer display</td>
              <td>1398 &times; 2034</td>
              <td rowSpan={2}>
                Apple names no replacement. Required starting in April 2027
              </td>
            </tr>
            <tr>
              <td>iPhone Duo, inner display</td>
              <td>2007 &times; 2853</td>
            </tr>
            <tr>
              <td>Dynamic Island, large display (6.9&Prime;)</td>
              <td>1260 &times; 2736, 1290 &times; 2796, 1320 &times; 2868</td>
              <td>Scaled from Face ID, large</td>
            </tr>
            <tr>
              <td>Face ID, large display (6.5&Prime;)</td>
              <td>1284 &times; 2778, 1242 &times; 2688</td>
              <td>Scaled from Dynamic Island, large</td>
            </tr>
            <tr>
              <td>Dynamic Island, medium display (6.3&Prime;)</td>
              <td>1179 &times; 2556, 1206 &times; 2622</td>
              <td>Scaled from Face ID, large</td>
            </tr>
            <tr>
              <td>Face ID, medium display (6.1&Prime;)</td>
              <td>1170 &times; 2532, 1125 &times; 2436, 1080 &times; 2340</td>
              <td>Scaled from Dynamic Island, medium</td>
            </tr>
            <tr>
              <td>Home Button, large display (5.5&Prime;)</td>
              <td>1242 &times; 2208</td>
              <td>Scaled from Face ID, medium</td>
            </tr>
            <tr>
              <td>Home Button, medium display (4.7&Prime;)</td>
              <td>750 &times; 1334</td>
              <td>Scaled from Home Button, large</td>
            </tr>
            <tr>
              <td>Home Button, 4&Prime; display</td>
              <td>640 &times; 1136, or 640 &times; 1096 without status bar</td>
              <td>Scaled from Home Button, medium</td>
            </tr>
            <tr>
              <td>Home Button, 3.5&Prime; display</td>
              <td>640 &times; 960, or 640 &times; 920 without status bar</td>
              <td>Scaled from Home Button, 4&Prime;</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The large Dynamic Island class covers iPhone 18 Pro Max, 17 Pro Max, 16
        Pro Max, 16 Plus, 15 Pro Max, 15 Plus, 14 Pro Max and iPhone Air. The
        medium one covers iPhone 18 Pro, 17 Pro, 17, 16 Pro, 16, 15 Pro, 15 and
        14 Pro.
      </p>

      <h3>Which iPhone set is required?</h3>
      <p>
        Apple&apos;s page gives two answers. Its list of required device sizes
        asks for &quot;at least one screenshot for iPhone with Dynamic Island
        (medium display)&quot;, the 6.3 inch class. Its table has no such note at
        that class. It marks Face ID, large, as &quot;required if app runs on
        iPhone and screenshots for iPhone with Dynamic Island (large display)
        aren&apos;t provided&quot;.
      </p>
      <p>
        We cannot tell you which one App Store Connect enforces. A set in the
        large Dynamic Island class plus one screenshot of 1206 &times; 2622
        satisfies both sentences.
      </p>

      <h3>iPhone Duo</h3>
      <p>
        Both displays of iPhone Duo share one set of up to 10 screenshots per
        language. Every other iPhone class on Apple&apos;s page has a note about
        scaled screenshots. The one for iPhone Duo has none, so do not count on
        your other iPhone screenshots to fill it. How to capture both displays,
        remove the alpha channel and upload the set is in our guide to{" "}
        <Link href="/blog/iphone-duo-app-store-screenshots">
          iPhone Duo App Store screenshots
        </Link>
        .
      </p>

      <h3>iPad sizes</h3>
      <div className="overflow-x-auto">
        <table className="min-w-[32rem]">
          <thead>
            <tr>
              <th>Display</th>
              <th>Portrait</th>
              <th>If you leave it out</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>13&Prime;</td>
              <td>2064 &times; 2752, 2048 &times; 2732</td>
              <td>Required if the app runs on iPad</td>
            </tr>
            <tr>
              <td>12.9&Prime;</td>
              <td>2048 &times; 2732</td>
              <td>Scaled from 13&Prime;</td>
            </tr>
            <tr>
              <td>11&Prime;</td>
              <td>
                1488 &times; 2266, 1512 &times; 2316, 1668 &times; 2420, 1668
                &times; 2388, 1640 &times; 2360
              </td>
              <td>Scaled from 13&Prime;</td>
            </tr>
            <tr>
              <td>10.5&Prime;</td>
              <td>1668 &times; 2224</td>
              <td>Scaled from 12.9&Prime;</td>
            </tr>
            <tr>
              <td>9.7&Prime;</td>
              <td>
                1536 &times; 2048, 768 &times; 1024, or 1536 &times; 2008, 768
                &times; 1004 without status bar
              </td>
              <td>Scaled from 10.5&Prime;</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Mac, Apple TV, Vision Pro and Apple Watch</h3>
      <table>
        <thead>
          <tr>
            <th>Platform</th>
            <th>Sizes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Mac</td>
            <td>
              1280 &times; 800, 1440 &times; 900, 2560 &times; 1600, 2880 &times;
              1800
            </td>
          </tr>
          <tr>
            <td>Apple TV</td>
            <td>1920 &times; 1080, 3840 &times; 2160</td>
          </tr>
          <tr>
            <td>Apple Vision Pro</td>
            <td>3840 &times; 2160</td>
          </tr>
          <tr>
            <td>Apple Watch Ultra 4, Ultra 3</td>
            <td>422 &times; 514</td>
          </tr>
          <tr>
            <td>Apple Watch Ultra 2, Ultra</td>
            <td>410 &times; 502</td>
          </tr>
          <tr>
            <td>Apple Watch Series 12, 11, 10</td>
            <td>416 &times; 496</td>
          </tr>
          <tr>
            <td>Apple Watch Series 9, 8, 7</td>
            <td>396 &times; 484</td>
          </tr>
          <tr>
            <td>Apple Watch Series 6, 5, 4, SE 3, SE 2, SE</td>
            <td>368 &times; 448</td>
          </tr>
          <tr>
            <td>Apple Watch Series 3, 2, 1</td>
            <td>312 &times; 390</td>
          </tr>
        </tbody>
      </table>
      <p>
        For Apple Watch you pick one of these sizes and use the{" "}
        <strong>same size in every language</strong>. An English set at 416
        &times; 496 and a German set at 396 &times; 484 break that rule.
      </p>

      <h3>How Apple fills the sizes you leave out</h3>
      <p>
        App Store Connect scales screenshots down for you. The third column of
        the tables above shows the source for each class. In order:
      </p>
      <ul>
        <li>
          iPhone: the two large classes (6.9&Prime; and 6.5&Prime;) stand in for
          each other. From there it goes to 6.3&Prime;, 6.1&Prime;, 5.5&Prime;,
          4.7&Prime;, 4&Prime; and 3.5&Prime;.
        </li>
        <li>
          iPad: 13&Prime; fills 12.9&Prime; and 11&Prime;. Then 12.9&Prime; fills
          10.5&Prime;, and 10.5&Prime; fills 9.7&Prime;.
        </li>
      </ul>
      <p>
        Scaling costs detail. A 1320 &times; 2868 design shown at 750 pixels wide
        loses its fine text. If your captions are small, add a separate set for
        the small classes. If they are large, let Apple scale.
      </p>

      <h2>Google Play: ranges, not fixed sizes</h2>
      <p>
        Google does not name a pixel size for phone screenshots. It sets limits,
        and any size inside them is valid. The numbers come from{" "}
        <a href={GOOGLE_SPECS_URL}>
          Google&apos;s page on preview assets
        </a>
        .
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[36rem]">
          <thead>
            <tr>
              <th>Asset</th>
              <th>Specification</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Phone screenshots</td>
              <td>
                320 to 3840 px per side; long side no more than 2.3&times; the
                short side; JPEG or 24-bit PNG, no alpha; max 8 MB each
              </td>
              <td>2 to 8</td>
            </tr>
            <tr>
              <td>Tablet and Chromebook</td>
              <td>1080 to 7680 px; 16:9 landscape or 9:16 portrait</td>
              <td>4 to 8</td>
            </tr>
            <tr>
              <td>Foldables</td>
              <td>
                960 to 3840 px per side; at least one 1:1 of the square inner
                screen; for apps also one 4:3 landscape of the wide inner screen
                and one 10:16 portrait of the folded outer screen
              </td>
              <td>3 to 8</td>
            </tr>
            <tr>
              <td>Wear OS</td>
              <td>Min 384 &times; 384, 1:1, no device frames allowed</td>
              <td>Minimum 1</td>
            </tr>
            <tr>
              <td>Android XR</td>
              <td>
                8:5 ratio, 3840 &times; 2400 recommended, 1920 &times; 1200
                minimum, max 8 MB each
              </td>
              <td>4 to 8</td>
            </tr>
            <tr>
              <td>Feature graphic</td>
              <td>1024 &times; 500, JPEG or 24-bit PNG, no alpha</td>
              <td>Required</td>
            </tr>
            <tr>
              <td>App icon</td>
              <td>512 &times; 512, 32-bit PNG with alpha, max 1024 KB</td>
              <td>Required</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The limit used to be 2:1. Google&apos;s English page says 2.3, while its
        German, Spanish and Polish versions still said 2:1 on {CHECKED_ON}. The
        difference matters: a raw capture of a 1080 &times; 2400 phone is 2.22
        times as tall as it is wide. To be safe with both, stay at 2:1 or below.
      </p>
      <p>
        Two more things to notice. Google publishes{" "}
        <strong>no separate pixel sizes for 7 inch and 10 inch tablets</strong>.
        And the icon is a PNG with an alpha channel, while screenshots and the
        feature graphic must not have one.
      </p>
      <p>
        The minimum is not what Google recommends. To be eligible for the larger
        formats in which Google Play recommends apps, you need at least four
        screenshots in 9:16 or 16:9, with at least 1080 &times; 1920 or 1920
        &times; 1080 pixels. For games it is three.
      </p>

      <h2>Side by side</h2>
      <table>
        <thead>
          <tr>
            <th>Rule</th>
            <th>App Store</th>
            <th>Google Play</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Sizing model</td>
            <td>Exact pixel values from a fixed list</td>
            <td>Range with a 2.3:1 limit</td>
          </tr>
          <tr>
            <td>Screenshot count</td>
            <td>1 to 10 per device size and language</td>
            <td>
              At least 2 to publish, up to 8 per device type. Tablets need at
              least 4, foldables at least 3
            </td>
          </tr>
          <tr>
            <td>Transparency</td>
            <td>Never allowed</td>
            <td>Not allowed on screenshots, the icon has an alpha channel</td>
          </tr>
          <tr>
            <td>Foldable phones</td>
            <td>iPhone Duo set, required starting in April 2027</td>
            <td>Own section with 3 to 8 screenshots</td>
          </tr>
          <tr>
            <td>Smaller devices</td>
            <td>Scaled down from your largest set</td>
            <td>Upload per device type</td>
          </tr>
          <tr>
            <td>Extra required graphic</td>
            <td>None</td>
            <td>Feature graphic 1024 &times; 500</td>
          </tr>
        </tbody>
      </table>

      <h2>When App Store Connect rejects a screenshot</h2>
      <p>Check these four things:</p>
      <ul>
        <li>
          <strong>
            &quot;The dimensions of one or more screenshots are wrong&quot;
          </strong>
          : the file is not exactly one of the listed sizes. Design tools round
          when a canvas is scaled. Set the artboard to the exact size and export
          at 1&times;.
        </li>
        <li>
          <strong>Alpha channel</strong>: a PNG can have one even if nothing in
          it looks transparent. Flatten the image or export a JPEG.
        </li>
        <li>
          <strong>Wrong device</strong>: a valid size in the wrong place, for
          example a 6.5 inch export under the 6.9 inch class.
        </li>
        <li>
          <strong>Apple Watch</strong>: different sizes in different languages.
        </li>
      </ul>

      <h2>Generating the full set without a design sprint</h2>
      <p>
        The arithmetic is what makes this painful. Two device families, five
        screenshots each, ten languages is 100 image exports, all at exact
        dimensions, all needing translated captions. Doing that by hand in a
        design tool once is tedious; doing it every release is unsustainable.
      </p>
      <p>
        A screenshot generator helps by separating the design from the export.
        You build one composition, a background, a device frame, your app capture
        and a headline, then export it for each device and language. AppBoard, our
        product, includes a{" "}
        <a href={`${APP_URL}/editor`}>free browser-based screenshot editor</a>{" "}
        for this: device mockups for iPhone, iPhone Duo, iPad, Android and Watch,
        gradient and mesh backgrounds, text and shape layers, one-click templates
        and panorama layouts that slice one wide image into consecutive store
        frames. It runs in a desktop browser, needs no account, and your images
        stay on your device.
      </p>
      <p>
        It does not export every size on this page. These are its canvases,
        portrait or landscape:
      </p>
      <ul>
        <li>iPhone: 1290 &times; 2796 and 1242 &times; 2688</li>
        <li>iPhone Duo: 1398 &times; 2034 and 2007 &times; 2853</li>
        <li>iPad: 2048 &times; 2732</li>
        <li>Android phone: 1080 &times; 1920</li>
        <li>
          Android tablet: 2048 &times; 2732, which is 3:4 and not the 9:16 that
          Google asks for on large screens
        </li>
      </ul>
      <p>
        The exported PNG has an alpha channel, although every pixel in it is
        opaque. Remove the channel before you upload the file yourself. The{" "}
        <Link href="/blog/iphone-duo-app-store-screenshots">
          iPhone Duo guide
        </Link>{" "}
        has a command for it.
      </p>
      <p>
        Whatever tool you use, the checklist is the same. Design at the largest
        size. Keep captions large enough to survive scaling. Flatten before
        export. Keep one source file per language rather than one per language
        per device.
      </p>

      <h2>Per-locale sets are where the work really is</h2>
      <p>
        Screenshot sets are per localization on both stores. If your captions are
        baked into the images, and they almost always are, then every language
        you add multiplies your export count. Upload English captions to a
        Japanese listing and Japanese users see English captions.
      </p>
      <p>
        This is the operational cost people underestimate when they decide to
        launch in twelve markets. We covered how to pick which markets are
        actually worth that cost in{" "}
        <Link href="/blog/app-store-localization">
          our guide to app store localization
        </Link>
        .
      </p>

      <h2>Sizes are the easy half</h2>
      <p>
        Getting the pixels right stops your upload from bouncing. It does not
        make anyone install your app. That is up to the order of the frames and
        the message on the first ones. Depending on orientation,{" "}
        <a href="https://developer.apple.com/app-store/asset-best-practices/">
          up to three screenshots can appear in App Store search results
        </a>
        , before anyone opens your page. We wrote about ordering and captioning
        in{" "}
        <Link href="/blog/app-screenshots-that-convert">
          app screenshots that convert
        </Link>
        .
      </p>

      <h2>Frequently asked questions</h2>
      {FAQ.map((entry) => (
        <div key={entry.question}>
          <h3>{entry.question}</h3>
          <p>{entry.answer}</p>
        </div>
      ))}

      <h2>What changed on this page</h2>
      <ul>
        <li>
          <strong>{CHECKED_ON}</strong>: added iPhone Duo, the iPhone 18 models,
          Apple&apos;s new class names, the 4, 3.5 and 9.7 inch classes, 1512
          &times; 2316 for the 11 inch iPad and the sizes of Apple Watch Ultra 2
          and Series 3. Corrected the order in which Apple scales, the Google
          Play limit from 2:1 to 2.3:1, and the answer about changing
          screenshots without a new version. Added foldables on Google Play.
        </li>
        <li>
          <strong>August 3, 2026</strong>: first version.
        </li>
      </ul>
    </ArticleLayout>
  );
}
