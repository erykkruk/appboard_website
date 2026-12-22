import { Footer, Header } from "@/components/layout";
import { ArrowRightIcon, ButtonLink, Eyebrow, JsonLd } from "@/components/ui";
import { buildFaqSchema } from "@/lib/schema";
import { buildAlternates } from "@/lib/i18n/routes";
import { APP_URL, buildPageMetadata } from "@/lib/seo";

import type { FaqEntry } from "@/lib/schema";
import type { Metadata } from "next";
import type { JSX } from "react";

const FAQ_DESCRIPTION =
  "Answers about AppBoard: trying it without an account, connecting App Store and Google Play, how store credentials are encrypted, publishing, AI and pricing.";

export const metadata: Metadata = buildPageMetadata({
  description: FAQ_DESCRIPTION,
  languages: buildAlternates("/faq"),
  path: "/faq",
  title: "FAQ: setup, stores, security and pricing",
});

interface FaqCategory {
  entries: FaqEntry[];
  title: string;
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    entries: [
      {
        answer:
          "AppBoard is one panel for managing your App Store and Google Play listings - metadata, screenshots, versions, reviews and ASO research - instead of jumping between App Store Connect and the Play Console. It's built for indie developers and small teams shipping the same app on both stores.",
        question: "What is AppBoard?",
      },
      {
        answer:
          "Yes. The live demo is a real AppBoard workspace pre-filled with example apps, reviews and listing history. It opens in one click - no signup and no store credentials - so you can click through every screen before deciding. The free ASO check-up works on any App Store or Google Play link without an account, and in your own workspace you add an app by pasting its store link.",
        question: "Can I try it without connecting my own apps?",
      },
      {
        answer:
          "No. Paste a link to your app's store page and AppBoard imports the public listing, the screenshots, ratings and reviews on its own: from the App Store in the languages its page has in the link's country, from Google Play in one language. The import does not bring the App Store subtitle, and Apple does not publish the keyword field, so both start empty. Connecting the store API is optional: it adds one-click publishing, screenshot upload and replying to reviews from the panel. Without it you copy the finished text into the console and mark it done in AppBoard.",
        question: "Do I need App Store Connect or Google Play API access?",
      },
      {
        answer:
          "You sign in with your email and a one-time code we send you. There's no password to create or remember, and nothing to reset.",
        question: "How does login work?",
      },
      {
        answer:
          "Under a minute from a store link - paste it and the listing is in. Connecting the store API for publishing takes about ten more minutes if you have your keys ready: an App Store Connect API key or a Google Play service account.",
        question: "How long does setup take?",
      },
      {
        answer:
          "Yes. AppBoard is an open-source product, and the whole tool runs in the web panel - there's no desktop app, no plugin and nothing to install. Any modern browser is enough.",
        question: "Is AppBoard open source, and do I need to install anything?",
      },
    ],
    title: "Getting started",
  },
  {
    entries: [
      {
        answer:
          "Both. App Store Connect connects with an API key - Issuer ID, Key ID and the .p8 file. Google Play connects with a service account JSON. Apps from both stores then sit side by side in one workspace.",
        question: "Which stores does AppBoard support?",
      },
      {
        answer:
          "Google's Reporting API doesn't expose apps that are still in draft, so a brand-new app won't show up on its own. Upload an app bundle for it in the Play Console first, then register its package manually and AppBoard will track it from then on.",
        question: "Why doesn't my Google Play draft app appear?",
      },
      {
        answer:
          "Yes. Press Sync All in the app to load what changed in the store console. In a language you have already edited in AppBoard, the editor keeps your text, so press \"store version\" next to the field on Text & keywords to take the new one. The page of an App Store version has no such button, so correct the text there by hand. For which screenshots are live and in what order, go by the store console. A full re-import is for the switch to a different account. It deletes the local data of that store: unpublished drafts, the change history, tracked keywords with their positions and editor scenes cannot be restored, and apps added by link do not come back. It brings back only the list of apps. Then open each app and press Sync All for its texts, and once more for the screenshots of every language, before you open Text & keywords.",
        question: "Can I re-sync everything from a store?",
      },
      {
        answer:
          "Yes. Your workspace holds all your apps from both stores, and app groups link the Android and iOS versions of the same app so you edit and compare them together.",
        question: "Can I manage multiple apps?",
      },
    ],
    title: "Stores & connections",
  },
  {
    entries: [
      {
        answer:
          "Encrypted at rest. By default AppBoard uses a key that stays on the server, separate from the database. If you want end-to-end encryption, turn on the optional vault in Settings: your passphrase then protects the key, and while the vault is locked the servers cannot read your credentials.",
        question: "How are my store credentials stored?",
      },
      {
        answer:
          "This only concerns the optional vault. There's no recovery code and no backdoor: a reset wipes the stored credentials and disconnects your stores, and you enter your keys again. Your apps, drafts and history stay. Without the vault there is no passphrase to forget.",
        question: "What happens if I forget my passphrase?",
      },
      {
        answer:
          "Read your apps, listings, screenshots and reviews, and send your changes and replies when you trigger them. New reviews are also synced once a day in the background. Listing text is never published to a store without an explicit action from you.",
        question: "What can AppBoard actually do with my keys?",
      },
      {
        answer:
          "The panel never shows them again after you save them, and every account has its own workspace, so other AppBoard users cannot reach your apps or your keys. AppBoard's server decrypts them when it talks to the store for you. With the optional vault it can do that only while the vault is unlocked.",
        question: "Who can see my credentials?",
      },
    ],
    title: "Security",
  },
  {
    entries: [
      {
        answer:
          "Not by itself. Listing text you edit stays a draft until you publish it, and you see a per-field diff of what will change first. Screenshots are different: they go to the store as soon as you upload them, on the App Store into the version you are editing and on Google Play into your store listing.",
        question: "Can AppBoard break my live listing?",
      },
      {
        answer:
          "Text changes you publish from the Text & keywords page, per field and per language, shown as a red/green diff. You can see what changed and when, and bring an old value back as a draft. Screenshots are not part of the history.",
        question: "What's tracked in history?",
      },
      {
        answer:
          "You can push a version as a draft or send it for review. When Google does not accept a draft for your app, the changes go to review right away. AppBoard doesn't override your managed publishing setting - that stays in the Play Console.",
        question: "What publishing options exist on Google Play?",
      },
      {
        answer:
          "Screenshots are managed per device and per language with the size shown in each slot, and the built-in editor composes scenes - device frame, background, headline - and exports each image at a fixed size for the device you pick, with language variants of the same scene.",
        question: "How does AppBoard handle screenshots?",
      },
      {
        answer:
          "Upload one wide panorama and AppBoard splits it into 2-10 consecutive screenshots (at most 8 for Google Play) for the panoramic store-listing effect. If an image has the wrong size, the crop tool turns it, for the App Store, into a size Apple accepts for iPhone, iPhone Duo or iPad.",
        question: "What about panoramas and wrong-sized images?",
      },
    ],
    title: "Editing & publishing",
  },
  {
    entries: [
      {
        answer:
          "Your own. AI runs through your OpenRouter key with any model you choose, and you pay the provider directly - AppBoard doesn't mark up or resell tokens.",
        question: "Whose AI key does AppBoard use?",
      },
      {
        answer:
          "It drafts descriptions, translations, keyword ideas and review replies. Everything the AI writes for listings and reviews is a suggestion you review and approve before it reaches a store.",
        question: "What does the AI actually do?",
      },
      {
        answer:
          "Yes. Scraping, rank tracking and heuristic grouping of negative reviews all work without an AI key. Adding your own key layers deeper AI analysis on top.",
        question: "Does research work without AI?",
      },
      {
        answer:
          "Yes. You can research any app on the stores - its keywords, the markets it ranks in and its reviews. With your own AI key you also get a comparison of its reviews with yours and an analysis of its icon and screenshots.",
        question: "Can I research competitors?",
      },
    ],
    title: "AI & research",
  },
  {
    entries: [
      {
        answer:
          "AppBoard is free while it's in beta. No credit card is required, and you'll get advance notice before any paid plan is introduced.",
        question: "How much does AppBoard cost?",
      },
      {
        answer:
          "Early users get notice and a migration path onto whatever plan fits - no silent charging and no surprise switch from free to paid.",
        question: "What happens to my account after the beta?",
      },
    ],
    title: "Billing",
  },
];

const ALL_FAQ_ENTRIES: FaqEntry[] = FAQ_CATEGORIES.flatMap(
  (category) => category.entries,
);

export default function FaqPage(): JSX.Element {
  return (
    <>
      <JsonLd data={buildFaqSchema("/faq", ALL_FAQ_ENTRIES)} />
      <Header />
      <main className="relative w-full flex-1">
        <section className="px-4 pb-6 pt-20 sm:px-6 sm:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow align="center">FAQ</Eyebrow>
            <h1 className="display mt-4 text-5xl text-foreground sm:text-6xl">
              Everything people ask before trusting us with their store keys
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Honest answers about how AppBoard connects to your stores, keeps your
              credentials encrypted, and lets you edit and publish without breaking
              anything live.
            </p>
          </div>
        </section>
        <section className="px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-14">
            {FAQ_CATEGORIES.map((category) => (
              <div key={category.title}>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {category.title}
                </h2>
                <div className="mt-6 space-y-3">
                  {category.entries.map((entry) => (
                    <details
                      className="group rounded-2xl border border-line bg-panel/40 px-6 py-4 transition-colors open:border-accent/40 open:bg-panel/70"
                      key={entry.question}
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                        {entry.question}
                        <span
                          aria-hidden="true"
                          className="text-xl leading-none text-accent-bright transition-transform duration-200 group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {entry.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-panel/40 px-8 py-12 text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Still have a question?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
              The fastest way to get an answer is to try it. Open the live demo and
              click through a real workspace, or create your own account free while
              AppBoard is in beta.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={`${APP_URL}/demo`} size="lg" variant="secondary">
                Explore the live demo
              </ButtonLink>
              <ButtonLink href={APP_URL} size="lg" variant="primary">
                Create free account
                <ArrowRightIcon className="size-4" />
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
