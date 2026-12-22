# Internationalization

The site ships English, Polish, German and Spanish. English lives at the root (`/pricing`), every
other locale lives under its prefix (`/pl/pricing`). English URLs are indexed and
must never move or redirect.

## The four moving parts

| File | Responsibility |
|------|----------------|
| `locales.ts` | The locale registry: codes, labels, `hreflang`, OG locale, path prefix, and **scope**. |
| `routes.ts` | Pairs the same page across locales, and builds `hreflang` alternates and the switcher links from those pairs. |
| `dictionaries.ts` | Shared chrome copy: header nav, footer columns, CTAs, article layout labels. |
| `content/*.ts` | Per-surface page copy, keyed by locale (`home.ts`, `docs.ts`, `pricing.ts`, `faq.ts`, `opensource.ts`). |

Routes come in two kinds. **Mirrored** paths keep their slug and only gain the
prefix, which is every marketing and docs page. **Translated** paths have a
different slug per locale and are listed explicitly in `TRANSLATED_PATHS`; blog
articles are the only ones, because their slugs are per-market SEO targets.

An entry in `TRANSLATED_PATHS` says "these articles are the same article". Join
only articles about the same topic, never the closest match: a reader who
switches language must land on the text they were reading. A group may lack any
language, English included. An article with no translation is not listed; its
switcher then leads to the blog in the other language.

## Locale scope

Not every locale gets the whole site. Each locale declares a `scope`:

| Scope | Serves | Use it for |
|-------|--------|------------|
| `site` | Every page, marketing and blog | A market where we translate the product |
| `blog` | The blog and its articles only | A market where we publish articles but do not translate the product pages |

Scope is expressed in the type system, not only in data. `SITE_LOCALES` and
`BLOG_ONLY_LOCALES` are separate tuples; `Locale` is their union and `SiteLocale`
is the first one alone. Marketing content and marketing components are keyed by
`SiteLocale`, so adding a blog-only locale never demands a homepage, pricing,
docs or legal translation. Shared chrome, the article layout and the globally
mounted feedback widget are keyed by `Locale` and must cover every market.

Current state: `en`, `pl`, `de` and `es` are all `site`. No locale is `blog`.

A `blog` locale is filtered out of `localesForPath`, so it never reaches the
sitemap, the `hreflang` alternates or the language switcher on a marketing page.
There is no way to emit a link to `/fr/pricing` when French is blog-scoped. On
blog pages it behaves like any other locale, and `localeHome` sends it to its
blog index rather than a marketing homepage it does not have.

Article coverage is independent of scope. A locale appears on a specific article
only once that article's slug is registered in `TRANSLATED_PATHS`, so you can
register a market before writing its articles without advertising alternates to
pages that do not exist yet.

`ROUTE_PAIRS` is the single source of truth for the sitemap, `hreflang`, the
language switcher, the "read in" link of an article and the route-pairing test in
`src/lib/content-registry.test.ts`. That test fails if a registered path has no
`page.tsx`, so the registry cannot drift from the filesystem. Pages do not pass
alternates: `buildPageMetadata` looks them up by `path`.

A new main page needs an entry in `MIRRORED_PATHS` and in `src/lib/site-pages.ts`
(sitemap and `llms.txt`). `src/app/pages.test.tsx` starts from the `page.tsx`
files and fails until both are there.

## Adding a locale

Say you are adding French as a **blog-only** locale.

1. **Registry.** Add `"fr"` to `BLOG_ONLY_LOCALES` in `locales.ts`, join both lists
   in `LOCALES`, and add a `fr` entry to `LOCALE_CONFIG` with `scope: "blog"`
   (`hreflang: "fr-FR"`, `ogLocale: "fr_FR"`, `pathPrefix: "/fr"`,
   `label: "Français"`). The switcher, `buildAlternates` and
   the sitemap pick it up automatically and confine it to the blog.
2. **Dictionary.** Add a `FR` object in `dictionaries.ts` and register it in the
   `CHROME` map. Only the blog nav entries matter for a blog-only locale, but the
   type requires the full object.
3. **Content.** Add `BLOG_ARTICLES_FR` and register it in `BLOG_ARTICLES_BY_LOCALE`
   in `src/lib/blog.ts`, then create `src/app/fr/blog/page.tsx` and one page per
   article. The registry test fails until every registered path has a page, so
   you cannot half-ship a locale.
4. **Translated slugs.** Add a `fr` path to the `TRANSLATED_PATHS` entry of each
   article that has a French counterpart. Articles without one simply advertise no
   French alternate.

For a **full-site** locale, use `scope: "site"` and additionally add a `fr` key to
each `content/*.ts` file plus the page files under `src/app/fr/...` mirroring the
English routes.

No other file needs changing. The sitemap, `hreflang` alternates, the switcher
and the tests all derive from the registry.

## Rules

- Pages pass `locale` explicitly to `Header`, `Footer` and every section. The
  default is always `DEFAULT_LOCALE`, so English pages render unchanged.
- Non-default locales set `lang` on the page's main element.
- Every page's canonical points at itself; `x-default` points at English and is
  left out when the page has no English version.
- Product terms stay in English across locales: App Store, Google Play, ASO,
  listing, open source, self-hosting.
