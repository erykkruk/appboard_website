import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleLayout } from "@/components/layout/article-layout";
import { getArticle } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";

import type { Metadata } from "next";
import type { JSX } from "react";

const SLUG = "respond-to-app-reviews";
const article = getArticle(SLUG);

export const metadata: Metadata = buildPageMetadata({
  description:
    "How replies to app reviews work on the App Store and Google Play, what a good answer says, and a routine that lets you answer every review.",
  path: `/blog/${SLUG}`,
  title: "How to respond to app reviews",
});

export default function Page(): JSX.Element {
  if (!article) {
    notFound();
  }

  return (
    <ArticleLayout article={article}>
      <p>
        Replying to reviews is the highest-leverage support work you are probably
        not doing. It is public, so every reply is read by future visitors, not
        just the one reviewer. On the App Store and on Google Play the reviewer
        gets a notification and can change the rating afterwards. And it is one
        of the few ASO levers that costs nothing but attention. The catch
        is consistency: replying once in a burst does little; replying to every
        review, always, is what compounds.
      </p>

      <h2>How replies work on each store</h2>
      <p>
        The mechanics differ enough to matter. On both stores your reply is
        public - there is no private channel - so treat every response as copy a
        prospective user will read.
      </p>
      <table>
        <thead>
          <tr>
            <th>Behavior</th>
            <th>App Store</th>
            <th>Google Play</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Public reply</td>
            <td>Yes</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Replies per review</td>
            <td>One reply, editable at any time</td>
            <td>One reply, editable at any time</td>
          </tr>
          <tr>
            <td>When it appears</td>
            <td>Within 24 hours, pending until then</td>
            <td>After you publish it</td>
          </tr>
          <tr>
            <td>Reviewer notified</td>
            <td>Yes</td>
            <td>Yes, but not about an edited reply</td>
          </tr>
        </tbody>
      </table>
      <p>
        Both stores let you edit your reply, so you can update it when a bug the
        reviewer reported is fixed - a nice touch that turns a one-star complaint
        into a visible &quot;fixed in 2.4&quot; note. An App Store reply{" "}
        <a href="https://developer.apple.com/help/app-store-connect/monitor-ratings-and-reviews/respond-to-reviews">
          can take up to 24 hours to appear
        </a>
        , and an edited one is marked as edited. Google describes its side in{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/138230?hl=en">
          the Play Console help
        </a>
        .
      </p>

      <h2>What a good reply does</h2>
      <p>
        Every reply is really for two audiences: the reviewer, and every future
        reader deciding whether to install. A good reply serves both. It should:
      </p>
      <ul>
        <li>
          <strong>Acknowledge the specific thing</strong>{" "}
          they mentioned, not a
          generic &quot;thanks for your feedback&quot;.
        </li>
        <li>
          <strong>Answer or route</strong> - give the fix, the workaround, or
          where to get help.
        </li>
        <li>
          <strong>Stay calm and human,</strong> especially on a harsh one-star.
          Future readers judge you by how you handle criticism.
        </li>
        <li>
          <strong>Close the loop</strong> when you ship a fix - a short update
          that the issue is resolved.
        </li>
      </ul>

      <h3>Bad vs good</h3>
      <table>
        <thead>
          <tr>
            <th>Weak reply</th>
            <th>Strong reply</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Thanks for your feedback!</td>
            <td>
              You are right that export was broken on iPad - it is fixed in 2.4,
              out now. Thanks for the nudge.
            </td>
          </tr>
          <tr>
            <td>Please contact support.</td>
            <td>
              Sorry about the sync delay. Email us your account and we will find
              the stuck record today.
            </td>
          </tr>
          <tr>
            <td>We are sorry you feel that way.</td>
            <td>
              That crash on launch was a real bug on Android 15 - patched in the
              latest update. Let me know if it persists.
            </td>
          </tr>
        </tbody>
      </table>

      <h2>Handling the one-star</h2>
      <p>
        Negative reviews are where replies pay off most, because they are what
        skeptics read first. Do not argue, do not get defensive, and never blame
        the user. Acknowledge, take responsibility for what is yours, and be
        specific about what happens next. A composed reply to an angry review
        often does more for conversion than a wall of five-star praise, because
        it shows you are present and honest.
      </p>
      <p>
        If a review is abusive or clearly violates store policy, you can report
        it rather than reply - but that bar is high. Most negative reviews are
        just frustrated users, and a good reply can turn them around.
      </p>

      <h2>A sustainable system</h2>
      <p>
        The reason developers stop replying is not that they do not care - it is
        that reviews are scattered across two consoles and it becomes a chore.
        The fix is to make it a small, routine habit rather than a periodic
        heroic effort.
      </p>
      <ol>
        <li>
          <strong>One place.</strong>{" "}
          Work through both stores&apos; reviews in one tool so you are not
          logging into two consoles. In AppBoard you{" "}
          <Link href="/docs/reviews">
            read and answer the reviews of both stores in one panel
          </Link>
          , with a page for each app.
        </li>
        <li>
          <strong>A fixed cadence.</strong> Ten minutes, twice a week, beats a
          three-hour catch-up once a quarter. Put it on the calendar.
        </li>
        <li>
          <strong>Draft, then approve.</strong> Templates and AI drafts speed up
          the boring 80% - a thank-you, a routing note - so you spend your energy
          on the reviews that need a real answer. Always read before you send; a
          canned reply that misses the point is worse than none.
        </li>
        <li>
          <strong>Close loops on fixes.</strong> Keep a note of reviewers who hit
          a bug, and when you ship the fix, update your reply. Google Play
          notifies the reviewer about your first reply, but not about an edit
          unless they have changed the review since.
        </li>
      </ol>
      <p>
        AppBoard drafts replies in the reviewer&apos;s language and waits for you
        to approve them, which is the balance that keeps this sustainable: fast
        on the routine ones, human on the ones that matter. But the tool is
        secondary. The habit - reply to every review, calmly, consistently - is
        what quietly lifts your rating over months.
      </p>

      <h2>Ask for reviews at the right moment</h2>
      <p>
        Replying well is half the loop; getting good reviews in the first place
        is the other half. Both platforms provide a native in-app review prompt
        (
        <a href="https://developer.apple.com/documentation/storekit/requesting-app-store-reviews">
          requestReview in Apple&apos;s StoreKit
        </a>{" "}
        and{" "}
        <a href="https://developer.android.com/guide/playcore/in-app-review">
          Google&apos;s In-App Review API
        </a>
        ) that shows the rating dialog without kicking the user out to the
        store. Use them - but timing is everything. Prompt after a moment of
        success (a completed workout, a saved file, a level cleared), never
        during onboarding, never after an error, and never twice in one session.
        The platforms also rate-limit these prompts: Apple shows one person at
        most three in 365 days, and Google has a quota of its own. A well-timed prompt on a happy user quietly raises your
        average far more reliably than begging for stars on a splash screen.
      </p>
      <p>
        And do not fake it. Both stores ban bought reviews and rewards for
        ratings.{" "}
        <a href="https://developer.apple.com/app-store/review/guidelines/#business">
          Apple&apos;s guidelines
        </a>{" "}
        name paid, incentivized, filtered and fake feedback, and breaking them can
        cost you your developer account.{" "}
        <a href="https://support.google.com/googleplay/android-developer/answer/9898684?hl=en">
          Google&apos;s policy
        </a>{" "}
        rules out incentives for ratings and reviews. The honest version - prompt at good moments,
        reply to everyone, fix what reviews reveal - is slower but it is the only
        one that survives.
      </p>

      <h2>The compounding part</h2>
      <p>
        None of this pays off in a week. But a listing where every recent review
        has a thoughtful developer reply tells a story no marketing copy can: the
        people behind this app are paying attention. Over a year, that is worth
        more than any single keyword.
      </p>
    </ArticleLayout>
  );
}
