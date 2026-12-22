# AppBoard Website

## Overview

Marketing/landing page website for AppBoard — an ASO (App Store Optimization) SaaS tool for managing apps in App Store and Google Play. Built with Next.js 16, TypeScript, and TailwindCSS 4. The website showcases AppBoard's features, pricing, and documentation for potential customers.

## Tech Stack

| Category | Technology | Version |
|----------|-----------|---------|
| Runtime | Bun | 1.3.x |
| Framework | Next.js | 16.x |
| UI Library | React | 19.x |
| Styling | Tailwind CSS | 4.x |
| Language | TypeScript | 5.x |
| Linter | ESLint | 9.x |
| Package Manager | Bun | - |

## Development Commands

| Command | Description |
|---------|------------|
| `bun dev` | Start dev server (http://localhost:6700) |
| `bun run build` | Production build |
| `bun start` | Start production server |
| `bun run lint` | Run ESLint |

## Directory Structure

```
src/
├── app/                           # Next.js App Router pages
│   ├── layout.tsx                # Root layout with metadata & structured data
│   ├── page.tsx                  # Homepage/landing page
│   ├── globals.css               # Global styles + Tailwind
│   ├── pricing/                  # Pricing page
│   ├── blog/                     # Blog section
│   ├── docs/                     # Documentation section
│   ├── aso-check/                # Free ASO check-up (also keyword-check/, screenshot-editor/)
│   ├── de/, es/, pl/             # German, Spanish and Polish pages
│   ├── llms.txt/                 # Page list for AI crawlers
│   ├── sitemap.ts                # Dynamic sitemap
│   └── robots.ts                 # Robots configuration
├── components/
│   ├── layout/                   # Layout components (Header, Footer, Navigation)
│   │   └── index.ts             # Barrel exports
│   ├── sections/                 # Landing page sections (Hero, Features, Pricing, CTA)
│   │   └── index.ts             # Barrel exports
│   └── ui/                       # Reusable UI primitives (Button, Card, Badge)
│       ├── cards/
│       ├── containers/
│       ├── buttons/
│       ├── forms/
│       ├── icons/
│       └── index.ts             # Main UI barrel export
├── lib/                          # Utilities, constants, helpers
│   ├── utils.ts                 # cn() utility
│   ├── seo.ts                   # SEO utilities
│   └── schema.ts                # JSON-LD schema generators
├── types/                        # Shared TypeScript types
└── styles/                       # Additional style files
public/
├── images/                       # Static images (screenshots, illustrations)
├── icons/                        # Icon assets (favicon, app icons)
└── videos/                       # Video assets (demo videos)
```

## Internationalization

The site ships English, Polish, German and Spanish. All four have the marketing
pages, the docs index and a blog with articles of their own. The docs guides, the
policy and the terms exist in English and Polish only. English stays at the root
(`/pricing`) and is indexed. Never move or redirect an English URL.
Other locales live under a prefix (`/pl/pricing`).

Everything derives from `src/lib/i18n/`: `locales.ts` (registry), `routes.ts`
(route pairs, `buildAlternates`), `dictionaries.ts` (shared header/footer
chrome), and `content/*.ts` (per-surface copy keyed by locale). The sitemap, the
`hreflang` tags, the language switcher and the route-pairing test all read from
`ROUTE_PAIRS`, so the registry cannot drift from the filesystem.

Each locale declares a **scope**: `site` (every page) or `blog` (the blog only,
for markets where we publish articles but do not translate the product). All four
locales are `site` today; the `blog` scope is kept for a future market. A
blog-scoped locale is filtered out of the sitemap, the `hreflang` alternates and
the language switcher on every non-blog page, so it can never produce a dead link.
The split is enforced by types: marketing surfaces are keyed by `SiteLocale`,
shared chrome by `Locale`.

**Adding a locale** = registry entry + dictionary + per-page content files and
routes. Nothing else. Full instructions in `src/lib/i18n/README.md`.

Rules: pages pass `locale` explicitly to `Header`, `Footer` and sections (default
`DEFAULT_LOCALE`); non-default locales set `lang` on their main element; canonical
points at itself; `x-default` points at the English page and is left out when a
page has no English version; product terms (App Store, Google
Play, ASO, listing, open source, self-hosting) stay English in every locale.

## Architecture Pattern

Static marketing website using Next.js App Router with server components. Pages are composed of section components. Reusable UI primitives in `components/ui/`.

**Component Hierarchy:**
```
Layout Components -> Section Components -> UI Components -> Interactive Elements
```

- **Layout Components**: App-wide elements (Header, Footer, Navigation)
- **Section Components**: Page-specific sections composed from UI components
- **UI Components**: Reusable building blocks (cards, buttons, containers)
- **Interactive Elements**: State-driven components with user interaction

## Module Structure

```
src/components/sections/{section-name}.tsx   # Section component
src/components/ui/{component-name}.tsx       # UI primitive
src/components/layout/{layout-part}.tsx      # Layout component
```

## Naming Conventions

- Files: kebab-case (e.g., `hero-section.tsx`, `pricing-card.tsx`)
- Components: PascalCase (e.g., `HeroSection`, `PricingCard`)
- Functions: camelCase
- Constants: SCREAMING_SNAKE_CASE
- CSS classes: Tailwind utility classes (no custom class names unless necessary)
- Types/Interfaces: PascalCase (e.g., `FeatureCardProps`)

## Error Handling

Standard Next.js error boundaries via `error.tsx` and `not-found.tsx` files.

```typescript
// Component Error Boundaries
export function SectionErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary
      fallback={<ErrorFallback />}
      onError={(error) => console.error('Section error:', error)}
    >
      {children}
    </ErrorBoundary>
  );
}
```

## Anti-patterns

- NEVER use `console.log` in production code
- NEVER hardcode colors/spacing — use Tailwind theme tokens
- NEVER use inline styles when Tailwind classes are available
- NEVER skip TypeScript types — no `any`
- NEVER import from `node_modules` directly — use package names
- NEVER add unnecessary comments — code should be self-documenting
- NEVER use string concatenation for class names — use `cn()` utility
- NEVER skip SEO metadata on new pages
- NEVER block AI crawlers in robots.txt

## Best Practices

- ALWAYS use `@/` path aliases for imports
- ALWAYS use Next.js `<Image>` for images (optimization)
- ALWAYS use Next.js `<Link>` for internal navigation
- ALWAYS use semantic HTML elements
- ALWAYS ensure responsive design (mobile-first)
- ALWAYS optimize for SEO (metadata, Open Graph, structured data)
- ALWAYS use server components by default, client components only when needed
- ALWAYS use barrel exports (`index.ts`) for clean imports
- ALWAYS add descriptive alt text on images
- ALWAYS use `cn()` utility for conditional classes
- ALWAYS run `bun run build` before committing

## New Feature Checklist

1. Create component in appropriate directory (`sections/`, `ui/`, `layout/`)
2. Use TypeScript props interface with explicit `JSX.Element` return type
3. Use Tailwind CSS for styling
4. Ensure responsive design (mobile-first)
5. Add proper SEO metadata if it's a page
6. Add page to sitemap if it's a new route
7. Add JSON-LD schema markup if relevant
8. Update barrel exports (`index.ts`)
9. Test build with `bun run build`
10. Run relevant review agents from `.claude/agents/`

## Ports

| Service | Port |
|---------|------|
| AppBoard Website (Next.js) | 6700 |
| AppBoard Backend (Elysia) | 6680 |
| AppBoard Admin Panel (Next.js) | 6600 |

## Agent System

This project uses a specialized agent system for code quality and consistency. **BEFORE every task, Claude MUST:**

1. **Read this CLAUDE.md** — Understand project context
2. **Identify task type** — architecture, code quality, security, testing, SEO
3. **Select appropriate agents** from `.claude/agents/`
4. **Apply guidelines** — follow both general and specific patterns

### Agent Decision Framework

| Task | Agents to Consult |
|------|-------------------|
| New page/section | architecture-review + seo-technical-review + seo-content-review |
| Bug fix | code-review + testing-review |
| Content/copy changes | seo-content-review + seo-ai-visibility-review |
| SEO audit | all 3 SEO agents |
| New API endpoint | architecture-review + security-review |
| Performance issue | performance-review + code-review |
| UI component | code-review + architecture-review |
| Schema/structured data | seo-technical-review |
| Refactoring | architecture-review + code-review + testing-review |

### Available Agents

```
.claude/agents/
├── architecture-review.md        # Component patterns, dependency flow, structure
├── code-review.md                # Code quality, naming, TypeScript, styling
├── security-review.md            # Security headers, validation, secrets
├── testing-review.md             # Testing strategies, coverage, patterns
├── performance-review.md         # Core Web Vitals, bundle, loading optimization
├── seo-technical-review.md       # Technical SEO: metadata, schema, crawlability
├── seo-content-review.md         # Content SEO: keywords, E-E-A-T, copy quality
└── seo-ai-visibility-review.md   # AI Search: GEO/AEO, extractability, authority
```

### Available Commands

```
.claude/commands/
├── commit.md                     # /commit — conventional commits
├── pr.md                         # /pr — structured PR creation
├── review.md                     # /review — route files to agents
└── quality-check.md              # /quality-check — full pipeline
```

## Claude Code Integration

| Type | Name | Purpose |
|------|------|---------|
| Agent | architecture-review | Module structure, component organization |
| Agent | code-review | Code quality, naming, TypeScript, styling |
| Agent | security-review | Input validation, headers, dependencies |
| Agent | testing-review | Test coverage, patterns |
| Agent | performance-review | Core Web Vitals, bundle, loading |
| Agent | seo-technical-review | Metadata, schema, crawlability |
| Agent | seo-content-review | Keywords, E-E-A-T, copy quality |
| Agent | seo-ai-visibility-review | AI search visibility, GEO/AEO |
| Command | /commit | Conventional commits |
| Command | /pr | Structured pull requests |
| Command | /review | Route changed files to agents |
| Command | /quality-check | Full quality pipeline |

---

## SEO-First Development Rules

This is a public-facing marketing website — SEO is paramount.

1. **Every new page** MUST have unique metadata (title 50-60 chars, description 150-160 chars, canonical URL, OG image)
2. **Every new page** MUST be added to `src/lib/site-pages.ts` (docs: `src/lib/docs.ts`, articles: `src/lib/blog.ts`). `src/app/sitemap.ts` and `llms.txt` are built from these lists
3. **Schema markup** on every page where relevant (use `src/lib/schema.ts` generators)
4. **AI-friendly content** — definition blocks, standalone fragments, FAQ sections, comparison tables
5. **NEVER block AI bots** in robots.txt (GPTBot, PerplexityBot, ClaudeBot, Google-Extended)
6. **Images** — always `next/image` with descriptive alt text, WebP format, proper width/height
7. **Headings** — exactly 1x H1 per page with primary keyword, hierarchical H2 -> H3
8. **Internal linking** — descriptive anchor text, no orphan pages
9. **Run SEO agents** after creating/modifying pages — `seo-technical-review` + `seo-content-review`

---

## AppBoard-Specific Content Context

### Key Features to Showcase
- **App Store Optimization** — keyword research, metadata optimization
- **Keyword Tracking** - rankings for App Store (00:00 and 12:00) and Google Play (once a day)
- **Listing Management** — manage app metadata across stores
- **Screenshot Tools** — visual optimization for store listings
- **AI-Powered Metadata** — AI generation for titles, descriptions, keywords
- **Review Management** — monitor and respond to app reviews
- **Analytics Dashboard** — download tracking, conversion rates

### Key Messaging
- **ASO Made Simple** — powerful tools, easy interface
- **AI-Powered Optimization** — metadata generation, keyword suggestions
- **Multi-Store Support** — App Store + Google Play in one place

### Facts Texts Must Not Get Wrong
Check a claim about AppBoard against the code of the panel and the backend, and a
claim about a store or another tool against its own page, on the day you write it.

- One account has one workspace. There are no teams, invites or roles.
- Up to 80 tracked keywords per market and app. App Store positions are checked at
  00:00 and 12:00, Google Play once a day.
- Store credentials are encrypted at rest with a server key. The end-to-end
  encrypted vault is optional.
- The change history holds texts published from the Text & keywords page. Restoring
  an old value creates a draft.
- Screenshots are not drafts. App Store: an upload, a copy, a new order and a delete
  go to the store right away. Google Play: an upload and a copy do; the site sends
  people to the Play Console to reorder and delete. App previews (video) are not
  supported.
- The free screenshot editor keeps everything in the browser. The free ASO check-up
  sends its scores to AppBoard and keeps a report for 365 days. It covers 30
  storefronts.
- The MCP server runs on the user's computer over STDIO. There is no hosted one.
- The code is source-available under PolyForm Noncommercial 1.0.0. Do not write
  "open source" in new text.

### Dates on Articles
`updated` in `src/lib/blog.ts` is the day of the last change a reader would notice.
It is shown on the page and sent as `dateModified` and as `lastmod` in the sitemap.
Set it when facts change, not for typo fixes. When an article says "checked on" a
date, move that date only after you read the sources again.

### Design Direction
- Modern SaaS landing page
- Dark theme with accent colors
- Clean typography, generous spacing
- Conversion-focused CTAs
- Trust signals (testimonials, partner logos)

---

## Coding Standards

### Comment Policy

**NO UNNECESSARY COMMENTS** — Code should be self-documenting through clear naming. Only comment for complex business logic or non-obvious behavior.

### TypeScript
- Explicit `JSX.Element` return types on all components
- No `any` types
- Typed event handlers
- Proper useState/useRef typing

### Component Pattern
```typescript
"use client"; // Only if interactive

import { cn } from "@/lib/utils";

interface ComponentProps {
  className?: string;
}

export function Component({ className }: ComponentProps): JSX.Element {
  return (
    <div className={cn("base-styles", className)}>
      {/* Content */}
    </div>
  );
}
```

### Page Pattern
```typescript
import { Header, Footer } from '@/components/layout';
import { HeroSection, FeaturesSection } from '@/components/sections';

export default function Page(): JSX.Element {
  return (
    <>
      <Header />
      <main className="relative w-full min-h-screen">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  );
}
```

---

## Final Compliance Review

After completing any task, verify:

- [ ] TypeScript types explicit and correct
- [ ] Performance — images optimized, lazy loading
- [ ] Accessibility — ARIA labels, semantic HTML, keyboard nav
- [ ] Responsive — mobile-first, proper breakpoints
- [ ] SEO — metadata, schema, sitemap updated
- [ ] Build passes — `bun run build` succeeds
- [ ] No unnecessary comments in code
