import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/layout/article-layout";
import { JsonLd } from "@/components/ui";
import { getArticle } from "@/lib/blog";
import { buildFaqSchema } from "@/lib/schema";
import { APP_URL, buildPageMetadata } from "@/lib/seo";

import type { FaqEntry } from "@/lib/schema";
import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "iphone-duo-app-store-screenshots";
const article = getArticle(SLUG);

/** The day the sources were read and the commands were run. */
const CHECKED_ON = "December 22, 2026";

export const metadata: Metadata = buildPageMetadata({
  description:
    "The four iPhone Duo screenshot sizes, the April 2027 rule in Apple's words, and commands that capture, convert and upload both displays.",
  locale: "en_US",
  path: `/blog/${SLUG}`,
  title: "iPhone Duo App Store screenshots: sizes and upload",
});

const CAPTURE = `xcrun simctl list devices booted
UDID=paste-the-id-here`;

const CAPTURE_OUTER = `xcrun simctl io "$UDID" screenshot --display=1 outer.png`;

const CAPTURE_INNER = `xcrun simctl io "$UDID" screenshot --display=3 inner.png`;

const CONVERT = `sips -s format jpeg -s formatOptions best outer.png --out outer.jpg
sips -s format jpeg -s formatOptions best inner.png --out inner.jpg
sips -g pixelWidth -g pixelHeight -g hasAlpha outer.jpg inner.jpg`;

const FASTLANE = `lane :duo_screenshots do
  upload_to_app_store(
    skip_binary_upload: true,
    skip_metadata: true,
    skip_app_version_update: true,
    run_precheck_before_submit: false,
    force: true
  )
end`;

const ASC_CHECK = `asc screenshots validate --path "./screenshots/duo" --device-type "IPHONE_DUO"`;

const ASC = `asc screenshots upload --app "APP_ID" --version "1.2.3" --locale "en-US" \\
  --path "./screenshots/duo" --device-type "IPHONE_DUO" --replace --dry-run`;

const ASC_LIBRARY = `asc screenshots upload --version-localization "LOCALIZATION_ID" \\
  --path "./screenshots/duo" --device-type "IPHONE_DUO" --asset-library --dry-run`;

const ASC_LOCALIZATION = `asc localizations list --app "APP_ID" --version "1.2.3" \\
  --locale "en-US" --output table`;

const FAQ: FaqEntry[] = [
  {
    answer:
      "Not today. Apple says they will be required starting in April 2027, without naming a day. Its news post and release notes say this for any app submitted, its specification page only for apps that use the iOS 27.1 SDK or later. Plan as if every update needs them.",
    question: "Are iPhone Duo screenshots required?",
  },
  {
    answer:
      "Not by scaling them. A 1320 x 2868 screenshot is more than twice as tall as it is wide. Both Duo displays are between 1.4 and 1.5 times as tall as they are wide, so you would have to stretch or crop it. Capture the app on the Duo simulator instead, because its layout is different there.",
    question: "Can I resize my iPhone screenshots for iPhone Duo?",
  },
  {
    answer:
      "Apple lists the sizes of both displays under one device, and we found no Apple sentence that demands both. Both displays share one set of 1 to 10 screenshots per language, so adding one from each costs you one more file.",
    question: "Do I need screenshots of both displays?",
  },
  {
    answer:
      "Apple has not announced any effect on ranking. What it promises is a badge on the product page once you submit iPhone Duo screenshots.",
    question: "Do iPhone Duo screenshots improve my App Store ranking?",
  },
  {
    answer:
      "Use the iOS 27.1 SDK or later, so Xcode 27.1 or newer. Apple says only those apps use the full displays of iPhone Duo. An app built with an older SDK runs too, but with empty space around it or next to the status bar.",
    question: "Which SDK do I need for iPhone Duo screenshots?",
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
        App Store Connect accepts iPhone Duo screenshots in four sizes, two for
        each display. Save them as JPEG or PNG without an alpha channel. You can
        upload 1 to 10 per language, and both displays share that one set: one
        order, one limit.
      </p>
      <table>
        <thead>
          <tr>
            <th>Display</th>
            <th>Portrait</th>
            <th>Landscape</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Outer (phone closed)</td>
            <td>1398 x 2034</td>
            <td>2034 x 1398</td>
          </tr>
          <tr>
            <td>Inner (phone open)</td>
            <td>2007 x 2853</td>
            <td>2853 x 2007</td>
          </tr>
        </tbody>
      </table>
      <p>
        They are optional today and required starting in April 2027. The sizes
        come from{" "}
        <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications">
          Apple&apos;s screenshot specifications
        </a>
        , read on {CHECKED_ON}.
      </p>

      <h2>Are iPhone Duo screenshots required for my app?</h2>
      <p>
        Not yet. Apple words the rule in two ways:
      </p>
      <ul>
        <li>
          <a href="https://developer.apple.com/news/?id=kkphp5qo">
            Apple&apos;s news post of October 5, 2026
          </a>
          : &quot;Starting April 2027, any apps or games submitted will need to
          include screenshots for iPhone Duo.&quot; The{" "}
          <a href="https://developer.apple.com/help/app-store-connect/release-notes/">
            App Store Connect release notes
          </a>{" "}
          and Apple&apos;s{" "}
          <a href="https://developer.apple.com/app-store/whats-new/">
            What&apos;s New page for the App Store
          </a>{" "}
          use the same sentence.
        </li>
        <li>
          <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications">
            The specification page
          </a>
          : &quot;Starting in April 2027, screenshots will be required for any
          app using the iOS 27.1 SDK or later.&quot;
        </li>
      </ul>
      <p>
        The first sentence covers everything you submit, the second only apps
        built with a recent SDK. In practice the gap is small, because{" "}
        <a href="https://developer.apple.com/app-store/submitting/">
          a separate rule
        </a>{" "}
        says that uploads from April 2027 must be built with the iOS 27 SDK or
        later. The two sentences then disagree only about an app built with the
        first iOS 27 SDK, before 27.1.
      </p>
      <p>
        Apple has not named a day in April. Plan as if your first update from
        April 2027 on needs the screenshots.
      </p>

      <h3>What you get for doing it earlier</h3>
      <p>
        A badge. Apple says the product page &quot;will display a badge to let
        people know your app is optimized for iPhone Duo&quot; when you submit
        Duo screenshots. It announces no effect on search ranking.
      </p>

      <h3>Is one display enough?</h3>
      <p>
        Apple puts all four sizes in one group, and we found no Apple sentence
        that demands both displays. Its{" "}
        <a href="https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots">
          help page on guideline 2.3.3
        </a>{" "}
        says that &quot;one screenshot for a device is sufficient as long as it
        shows your app in use&quot;, without naming iPhone Duo. We recommend at
        least one of each anyway, because your app looks different on the two
        displays.
      </p>

      <h2>Capture both displays in the simulator</h2>
      <p>
        The simulator for iPhone Duo comes with Xcode 27.1 and later. What
        follows is our own test, run on {CHECKED_ON} with Xcode 27.2 (27B52) and
        an iPhone Duo simulator on iOS 27.2.
      </p>
      <p>
        Build your app with the iOS 27.1 SDK or later first. With an older SDK
        it{" "}
        <a href="https://developer.apple.com/iphone-duo/prepare/">
          does not fill the displays
        </a>
        , and the screenshots show that. Then start the simulator and give it
        time: Apple lists as a{" "}
        <a href="https://developer.apple.com/documentation/xcode-release-notes/xcode-27_2-release-notes">
          known issue in Xcode 27.2
        </a>{" "}
        that Duo screenshots can be black for up to a few minutes after the
        device has booted.
      </p>
      <p>Get the ID of the running simulator:</p>
      <pre>
        <code>{CAPTURE}</code>
      </pre>
      <p>
        Fold and unfold the phone with the{" "}
        <a href="https://developer.apple.com/documentation/xcode/interacting-with-your-app-in-device-hub">
          Closed, Partially Open and Open buttons in Device Hub
        </a>
        . Click Closed, go to the screen you want and capture the outer display:
      </p>
      <pre>
        <code>{CAPTURE_OUTER}</code>
      </pre>
      <p>Click Open and capture the inner display:</p>
      <pre>
        <code>{CAPTURE_INNER}</code>
      </pre>
      <p>
        Display 1 gave us a file of 1398 x 2034 pixels, display 3 one of 2007 x
        2853. Without <code>--display</code>{" "}
        the command stops with exit code 22
        and the message &quot;Cannot choose between 2 displays. Specify one with
        --display&quot;. It also lists both displays with their numbers, so
        check there if yours differ.
      </p>
      <p>
        We measured portrait only. If you turn the phone, look at the picture
        and at its size before you upload it.
      </p>
      <p>
        If you take screenshots in UI tests: Xcode 27.3 adds{" "}
        <a href="https://developer.apple.com/documentation/xcuiautomation/xcuihinge">
          XCUIHinge
        </a>
        , which lets a test set the angle of the hinge. Apple says this can
        switch the display. We have not tried it.
      </p>

      <h3>Remove the alpha channel</h3>
      <p>
        The PNG that <code>simctl</code>{" "}
        writes has an alpha channel, although
        every pixel in it is opaque. Apple&apos;s page says images can&apos;t
        include one. Convert the files with <code>sips</code>, which is part of
        macOS, and let it print the result:
      </p>
      <pre>
        <code>{CONVERT}</code>
      </pre>
      <p>
        <code>hasAlpha</code> has to be <code>no</code>, and width and height
        have to match the table at the top. This route kept the most detail of
        those we tried:
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-[34rem]">
          <thead>
            <tr>
              <th>What we ran</th>
              <th>Alpha channel</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                PNG, then <code>sips</code> to JPEG as above
              </td>
              <td>No</td>
              <td>Closest to the PNG: PSNR 53.4 dB</td>
            </tr>
            <tr>
              <td>
                <code>--type=jpeg</code>
              </td>
              <td>No</td>
              <td>Visible compression in flat areas: PSNR 46.4 dB</td>
            </tr>
            <tr>
              <td>
                <code>--mask=black</code>
              </td>
              <td>No</td>
              <td>Black corners in the picture</td>
            </tr>
            <tr>
              <td>
                <code>--mask=alpha</code>
              </td>
              <td>Yes</td>
              <td>Transparent corners</td>
            </tr>
            <tr>
              <td>
                <code>--mask=ignored</code>
              </td>
              <td>Yes</td>
              <td>The full rectangle</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Do not use 1878 x 2670 as a target. That is the resolution of the inner
        panel in{" "}
        <a href="https://www.apple.com/iphone-duo/specs/">
          Apple&apos;s tech specs
        </a>
        , and it is not on the list of accepted screenshot sizes.
      </p>

      <h2>Upload the set</h2>
      <h3>In the browser</h3>
      <ol>
        <li>
          In App Store Connect, open your app and select the version in the
          sidebar. It has to be editable, for example in the status Prepare for
          Submission. If your app is live and has no such version, create one.
        </li>
        <li>
          Go to Product Page Information, App Previews and Screenshots, and
          choose the language at the top right.
        </li>
        <li>
          Select the device tab for iPhone Duo and drag in the files of both
          displays.
        </li>
        <li>Put them in order, save and submit the version for review.</li>
      </ol>
      <p>
        You can also upload to the Asset Library first: click Asset Library in
        the sidebar, then the add button, then Previews and Screenshots.
        According to Apple, Browse Assets on the version page offers approved,
        compatible files. For screenshots that App Review has not approved yet,
        use the steps above. Apple describes both ways in{" "}
        <a href="https://developer.apple.com/help/app-store-connect/manage-app-information/manage-your-app-store-assets">
          Manage your App Store assets
        </a>
        .
      </p>

      <h3>With the App Store Connect API</h3>
      <p>
        Use the{" "}
        <a href="https://developer.apple.com/documentation/appstoreconnectapi/app-asset-library">
          App Asset Library
        </a>
        . The older screenshot sets{" "}
        <a href="https://developer.apple.com/documentation/appstoreconnectapi/migrating-to-the-app-asset-library">
          are deprecated
        </a>
        , and{" "}
        <a href="https://developer.apple.com/documentation/appstoreconnectapi/screenshotdisplaytype">
          their list of display types
        </a>{" "}
        has no value for iPhone Duo.
      </p>
      <ol>
        <li>
          Read the library ID of the app:{" "}
          <code>GET /v1/apps/&#123;id&#125;/assetLibrary</code>
        </li>
        <li>
          Find the placement group with the platform{" "}
          <code>IPHONE_APP_STORE</code> and the display class{" "}
          <code>IPHONE_DUO</code>: <code>GET /v1/appAssetLibraryRefData</code>.
          The iMessage group has the same display class, so check both. Apple
          asks you to look the group up and not to hard-code it.
        </li>
        <li>
          Reserve each file with the category{" "}
          <code>APP_SCREENSHOTS_AND_PREVIEWS</code>:{" "}
          <code>POST /v1/appAssetLibraryImages</code>
        </li>
        <li>
          Send the bytes to the <code>uploadOperations</code> of the response,
          then commit with <code>uploaded: true</code>:{" "}
          <code>PATCH /v1/appAssetLibraryImages/&#123;id&#125;</code>
        </li>
        <li>
          When the state is <code>PREPARE_FOR_SUBMISSION</code>, place the image
          as <code>APP_SCREENSHOT</code> in that group and language:{" "}
          <code>POST /v1/appAssetLibraryPlacements</code>
        </li>
        <li>
          Set the order for both displays together:{" "}
          <code className="wrap-anywhere">
            POST /v1/appAssetLibraryPlacementOrderingRequests
          </code>
        </li>
      </ol>
      <p>
        A placement group holds{" "}
        <a href="https://developer.apple.com/documentation/appstoreconnectapi/discovering-asset-specifications">
          up to 10 screenshots
        </a>
        . The outer and the inner display count against the same 10.
      </p>

      <h3>With fastlane</h3>
      <p>
        We read the source code of fastlane and of the next tool and tried their
        local checks, but we have not uploaded with either to a real App Store
        Connect account.
      </p>
      <p>
        fastlane has supported iPhone Duo since{" "}
        <a href="https://rubygems.org/gems/fastlane/versions/2.241.1">
          version 2.241.1 of October 15, 2026
        </a>{" "}
        (
        <a href="https://github.com/fastlane/fastlane/pull/30444">
          pull request 30444
        </a>
        ). It recognizes the device by the pixel size of the file, so you name no
        device. Put the files of both displays into the folder of the language,
        for example <code>fastlane/screenshots/en-US</code>, and add a lane to
        your Fastfile:
      </p>
      <pre>
        <code>{FASTLANE}</code>
      </pre>
      <ul>
        <li>
          <strong>Order:</strong> it comes from the file names. Start them with{" "}
          <code>01_</code>, <code>02_</code> and so on, counting through both
          displays.
        </li>
        <li>
          <strong>Existing screenshots:</strong> by default, fastlane adds your
          files to those already there. With{" "}
          <code>overwrite_screenshots: true</code> it first deletes the sets of
          all devices in that language, not only the Duo set. Use it only if the
          folder holds the screenshots of every device.
        </li>
        <li>
          <strong>Other sets:</strong> after the upload, fastlane sorts every
          screenshot set of this version by file name, in all languages and for
          all devices. If you arranged other sets by hand, that order is lost
          unless their file names are numbered too.
        </li>
        <li>
          <strong>Preview:</strong> without <code>force: true</code>, fastlane
          opens an HTML preview and waits for your OK. On a CI server it stops
          there with an error and uploads nothing.
        </li>
        <li>
          <strong>Version:</strong> without{" "}
          <code>skip_app_version_update: true</code>, fastlane reads the version
          number of the newest <code>.ipa</code> file in your project folder and
          changes the version in App Store Connect to match. With it, an editable
          version must already exist.
        </li>
        <li>
          <strong>Alpha channel:</strong> fastlane does not look for one, so check
          your files before.
        </li>
        <li>
          <strong>Precheck:</strong> it runs after the upload and ends with an
          error when you sign in with an API key, because it cannot check in-app
          purchases that way. That is why the lane turns it off.
        </li>
      </ul>

      <h3>With the asc command line tool</h3>
      <p>
        <a href="https://github.com/rorkai/App-Store-Connect-CLI">asc</a> is a
        separate command line tool for App Store Connect, not made by Apple. It
        has accepted Duo screenshots since{" "}
        <a href="https://asccli.sh/changelog">
          version 5.12.0 of October 6, 2026
        </a>{" "}
        (
        <a href="https://github.com/rorkai/App-Store-Connect-CLI/pull/2926">
          pull request 2926
        </a>
        ). One of its commands is useful even if you upload another way. It
        checks a folder on your computer, without an account:
      </p>
      <pre>
        <code>{ASC_CHECK}</code>
      </pre>
      <p>
        We ran it with version 7.21.5. It reports a wrong pixel size, an alpha
        channel and more than 10 files. For the upload you name the app, the
        version, the language and the device:
      </p>
      <pre>
        <code>{ASC}</code>
      </pre>
      <p>
        <code>APP_ID</code> is the numeric ID of your app.{" "}
        <code>--replace</code> makes the Duo set match your folder and leaves the
        sets of other devices alone. <code>--dry-run</code> prints the plan and
        changes nothing. To run it for real, put <code>--confirm</code> in its
        place. asc sorts file names as plain text, so <code>10_</code> comes
        before <code>2_</code>. Names like <code>02_</code> avoid that.
      </p>
      <p>
        By default, both tools use the older screenshot sets with a display type{" "}
        <code>APP_IPHONE_DUO</code>{" "}
        that Apple&apos;s documentation does not
        list. Since version 6.3.0, the upload command of asc can use the App Asset
        Library instead. With <code>--asset-library</code> it adds to the
        screenshots already there and cannot be combined with{" "}
        <code>--replace</code>. To remove old ones, use the separate command{" "}
        <code>asc asset-library placements delete</code>. The upload needs the ID
        of the language version:
      </p>
      <pre>
        <code>{ASC_LIBRARY}</code>
      </pre>
      <p>
        To run this one for real, only remove <code>--dry-run</code>.{" "}
        <code>--confirm</code> belongs to <code>--replace</code> and causes an
        error here. <code>LOCALIZATION_ID</code> is not the language code. This
        command prints it:
      </p>
      <pre>
        <code>{ASC_LOCALIZATION}</code>
      </pre>

      <h3>With AppBoard</h3>
      <p>
        AppBoard is our product. Its{" "}
        <a href={`${APP_URL}/editor`}>free screenshot editor</a> runs in the
        browser without an account. It has a canvas for the outer and for the
        inner display and draws the phone closed, open, and open upright. The
        AppBoard panel uploads Duo screenshots to App Store Connect, both
        displays in one ordered set, and can copy the set to another language. So
        far we have tested that upload against a simulated App Store Connect only.
        App preview videos are not supported.
      </p>
      <p>
        The editor exports PNG files with an alpha channel. The panel removes it
        when it uploads. If you upload the files another way, convert them first
        as shown above.
      </p>

      <h2>Which display and orientation goes first?</h2>
      <p>
        Apple sets no order for the two displays. Its{" "}
        <a href="https://developer.apple.com/app-store/asset-best-practices/">
          guidance for App Store assets
        </a>{" "}
        and its{" "}
        <a href="https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots">
          help page on guideline 2.3.3
        </a>{" "}
        still settle most of it:
      </p>
      <ul>
        <li>
          Lead with your strongest feature, on the display that shows it best.
          Depending on orientation, up to three screenshots can appear in search
          results.
        </li>
        <li>
          Show the app in use in more than half of the screenshots. App Review
          looks at the set of each device, so this counts for the Duo set alone.
        </li>
        <li>
          Check the result with the preview tool in App Store Connect. It shows
          the product page on iPhone Duo.
        </li>
      </ul>
      <p>
        <a href="https://developer.apple.com/help/app-store-connect/reference/app-information/app-preview-specifications">
          App previews for iPhone Duo
        </a>{" "}
        are optional, up to three per language, and use the normal iPhone video
        sizes: 886 x 1920 or 1920 x 886.
      </p>

      <h2>Frequently asked questions</h2>
      {FAQ.map((entry) => (
        <div key={entry.question}>
          <h3>{entry.question}</h3>
          <p>{entry.answer}</p>
        </div>
      ))}

      <p>
        Checked on {CHECKED_ON} against the Apple pages linked above and the
        source code of fastlane 2.243.0 and asc 7.21.5. For every other device,
        see our{" "}
        <Link href="/blog/app-store-screenshot-sizes">
          list of App Store and Google Play screenshot sizes
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
