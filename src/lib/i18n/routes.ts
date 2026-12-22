import { ALL_DOC_PAGES } from "@/lib/docs";
import {
  DEFAULT_LOCALE,
  LOCALE_CONFIG,
  LOCALE_LIST,
  LOCALES,
  localeCoversPath,
  localeFromPath,
  localeHome,
  withLocalePrefix,
  type Locale,
  type LocaleConfig,
} from "@/lib/i18n/locales";

/**
 * A path in every locale that serves it. A locale without the page is absent,
 * so nothing downstream can emit a link, an alternate or a sitemap entry for a
 * page that does not exist. That includes English: some guides were written for
 * the Polish, German and Spanish market only.
 */
export type RoutePair = Partial<Record<Locale, string>>;

/**
 * Paths that keep the same slug in every locale and only gain the locale
 * prefix. Adding a locale needs no change here.
 */
const MIRRORED_PATHS: string[] = [
  "/",
  "/pricing",
  "/faq",
  "/opensource",
  "/policy",
  "/terms",
  "/docs",
  "/blog",
  "/screenshot-editor",
  "/aso-check",
  "/keyword-check",
  ...ALL_DOC_PAGES.map((page) => `/docs/${page.slug}`),
];

/**
 * Pages whose slug is itself translated, one entry per group of translations.
 * Blog articles are the only such routes: their slugs are SEO targets per
 * market. An entry becomes hreflang, the language switcher and the "read in"
 * link, so it may only join articles about the same topic. An article without a
 * translation is not listed.
 */
const TRANSLATED_PATHS: RoutePair[] = [
  {
    de: "/de/blog/app-preview-video-oder-screenshots",
    en: "/blog/app-preview-video-vs-screenshots",
    es: "/es/blog/video-promocional-o-capturas",
    pl: "/pl/blog/wideo-promocyjne-aplikacji",
  },
  {
    de: "/de/blog/aso-agentur-kosten",
    en: "/blog/app-store-optimization-services",
    es: "/es/blog/agencia-aso-precios",
  },
  {
    de: "/de/blog/app-store-connect-app-veroeffentlichen",
    es: "/es/blog/app-store-connect-publicar-app",
    pl: "/pl/blog/app-store-connect-publikacja-aplikacji",
  },
  {
    de: "/de/blog/app-store-optimierung",
    es: "/es/blog/posicionamiento-aso",
    pl: "/pl/blog/pozycjonowanie-aplikacji-mobilnych",
  },
  {
    de: "/de/blog/google-play-console-app-veroeffentlichen",
    es: "/es/blog/google-play-console-publicar-app",
    pl: "/pl/blog/google-play-console-publikacja-aplikacji",
  },
];

function buildMirroredPair(englishPath: string): RoutePair {
  const pair: RoutePair = {};

  for (const locale of LOCALES) {
    if (localeCoversPath(locale, englishPath)) {
      pair[locale] = withLocalePrefix(englishPath, locale);
    }
  }

  return pair;
}

export const ROUTE_PAIRS: RoutePair[] = [
  ...MIRRORED_PATHS.map(buildMirroredPair),
  ...TRANSLATED_PATHS,
];

const PAIR_BY_PATH = new Map<string, RoutePair>();

for (const pair of ROUTE_PAIRS) {
  for (const path of Object.values(pair)) {
    PAIR_BY_PATH.set(path, pair);
  }
}

function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }

  return path;
}

/** The counterpart of any known path in every locale, or null if unpaired. */
export function findRoutePair(path: string): RoutePair | null {
  return PAIR_BY_PATH.get(normalizePath(path)) ?? null;
}

/** The locales that serve a page, in registry order. Empty if unpaired. */
export function localesForPath(path: string): Locale[] {
  const pair = findRoutePair(path);

  return LOCALES.filter((locale) => pair?.[locale]);
}

/** The localized path for an English path, falling back to the prefix rule. */
export function getLocalizedPath(englishPath: string, locale: Locale): string {
  return (
    findRoutePair(englishPath)?.[locale] ??
    withLocalePrefix(englishPath, locale)
  );
}

function isArticlePath(path: string): boolean {
  const { pathPrefix } = LOCALE_CONFIG[localeFromPath(path)];

  return path.startsWith(`${pathPrefix}/blog/`);
}

export interface SwitcherOption {
  config: LocaleConfig;
  href: string;
}

/**
 * The locales the switcher should offer on a given page. A blog-only locale is
 * offered on blog pages and nowhere else. An article always offers every
 * locale: its translation if there is one, otherwise the blog in that language,
 * never an article about something else. On an unknown page only locales that
 * serve the whole site are offered, each pointing at its landing page.
 */
export function switcherOptions(path: string): SwitcherOption[] {
  const pair = findRoutePair(path);

  if (isArticlePath(path)) {
    const translations: RoutePair = pair ?? { [localeFromPath(path)]: path };

    return LOCALE_LIST.map((config) => ({
      config,
      href:
        translations[config.code] ?? getLocalizedPath("/blog", config.code),
    }));
  }

  if (pair) {
    return LOCALE_LIST.filter((config) => pair[config.code]).map((config) => ({
      config,
      href: pair[config.code] as string,
    }));
  }

  return LOCALE_LIST.filter((config) => config.scope === "site").map(
    (config) => ({ config, href: localeHome(config.code) }),
  );
}

/**
 * hreflang alternates for any page of a pair, keyed the way Next.js expects.
 * x-default points at English and is left out when there is no English page:
 * naming one of the translations as the default would be a guess. A page
 * without a translation has no alternates.
 */
export function buildAlternates(path: string): Record<string, string> {
  const pair = findRoutePair(path) ?? {};
  const locales = localesForPath(path);

  if (locales.length < 2) {
    return {};
  }

  const alternates: Record<string, string> = {};

  for (const locale of locales) {
    alternates[LOCALE_CONFIG[locale].hreflang] = pair[locale] as string;
  }

  const defaultPath = pair[DEFAULT_LOCALE];

  if (defaultPath) {
    alternates["x-default"] = defaultPath;
  }

  return alternates;
}
