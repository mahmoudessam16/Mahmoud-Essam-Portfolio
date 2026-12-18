# Architecture

Single-page portfolio on **Next.js 16 App Router** (Turbopack), React 19, Tailwind CSS v4,
TypeScript (strict). No backend, no CMS, no API routes: all content is static TypeScript data.

## File tree

```
├─ AGENTS.md / CLAUDE.md        agent instructions (CLAUDE.md imports AGENTS.md)
├─ docs/                        architecture.md, design-system.md
├─ next.config.ts               strict mode + Turbopack rule: *.css → @tailwindcss/turbopack
├─ eslint.config.mjs            eslint-config-next (core-web-vitals + typescript)
├─ tsconfig.json                strict, alias @/* → src/*
├─ public/
│  ├─ Mahmoud-Essam-CV.pdf      linked from Hero, Header, Log, Footer
│  └─ portrait-2026.png         Hero sticker (600×1085 transparent cut-out)
└─ src/
   ├─ app/
   │  ├─ layout.tsx             <html>, font, metadata, JSON-LD, boot script, InkClick, PenCursor
   │  ├─ page.tsx               "/": Intro + .notebook(MarginDoodles, Header, main, Footer)
   │  ├─ globals.css            Tailwind import, @theme tokens, all custom CSS (~700 lines)
   │  ├─ icon.svg               favicon: hand-drawn M + red underline
   │  ├─ robots.ts / sitemap.ts metadata routes (sitemap lists "/" only)
   ├─ data/site.ts              ALL copy + types: siteUrl, person, hero, studies, portrait, roles, about
   ├─ lib/
   │  ├─ signature.ts           cursive glyph table → SVG path strings for "Mahmoud Essam"  [LOCKED]
   │  └─ cube.ts                3×3 Rubik's cube model: parse scramble, inverse states, transforms
   └─ components/
      ├─ Intro.tsx              pen-writes the name; inline vanilla-JS animation          [LOCKED]
      ├─ Header.tsx             sticky bar, InkSignature, nav, CV tape (client)          [LOCKED]
      ├─ Hero.tsx               headline, sub, CTAs, skills strip, portrait sticker (client)[LOCKED]
      ├─ MarginDoodles.tsx      static SVG sketches around the Hero                       [LOCKED]
      ├─ Work.tsx               "Projects" section → maps studies to CaseStudy
      ├─ CaseStudy.tsx          scroll-driven Problem → Approach → Result + MiniCube (client)
      ├─ MiniCube.tsx           CSS-3D cube that solves with scroll progress (client)
      ├─ FieldFigure.tsx        taped screenshot, or SVG sketch of `figure.sketch` steps
      ├─ Log.tsx                work-log ledger from `roles`
      ├─ About.tsx              short about + meta list
      ├─ Footer.tsx             #contact: CTA heading, email, stamp links, colophon
      ├─ Reveal.tsx             framer-motion fade-up on enter viewport (client)
      ├─ Snap.tsx               pads children to next multiple of --rule (client)
      ├─ Crosshair.tsx          tiny SVG icon (footer)
      ├─ InkClick.tsx           ink-blot on pointerdown, Web Animations API (client)
      ├─ PenCursor.tsx          drag-to-draw red ink on a fixed canvas (client)
      └─ PhotoCard.tsx          taped polaroid card: UNUSED (intended for /about)
```

## App Router structure

| Route | Source | Notes |
| --- | --- | --- |
| `/` | `app/page.tsx` | Only real page. Sections are anchors: `#top`, `#work`, `#log`, `#about`, `#contact`. |
| `/icon.svg` | `app/icon.svg` | File-convention favicon. |
| `/robots.txt` | `app/robots.ts` | Allows all; points to sitemap. |
| `/sitemap.xml` | `app/sitemap.ts` | Only `siteUrl`. Add new routes here when built. |
| `/projects`, `/about` | n/a | **Planned in CLAUDE.md, not built.** |

`layout.tsx` owns: `Plus_Jakarta_Sans` → `--font-jakarta`, `metadata` (title `Mahmoud Essam`,
OG/Twitter, canonical), `viewport.themeColor #fbf1c1`, Person JSON-LD, a skip link, and two
global client effects (`<InkClick/>`, `<PenCursor/>`).

## Data flow

```
src/data/site.ts  ──(import, build time)──▶  Server Components (page, Work, Log, About, Footer…)
                                              └─ props ─▶ Client Components (CaseStudy, MiniCube…)
```

- One-way, static. No fetching, no state store, no context providers.
- `siteUrl` is resolved from `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → localhost.
- `Study.scramble` (cube notation) → `lib/cube.ts` → per-cubie transforms driven by a framer-motion
  `MotionValue` from `CaseStudy`'s `useScroll`.
- `signaturePaths()` runs at render on the server; the path strings ship in the HTML, and
  Intro's inline script animates them before hydration.

### Cross-component signals (via `<html data-intro>`)
1. `layout.tsx` boot script sets `data-intro="off"` immediately under reduced motion.
2. `Intro` script sets `data-intro="off"` on click, or after write + hold + fade.
3. `Hero` watches it with a `MutationObserver` and adds `.is-landed` (portrait toss-in).
   Fallback: lands at 6.5s if the intro script never runs (CSS `intro-out` fades at 6s).

## Server / client boundaries

| Server (default) | Client (`"use client"`) | Why client |
| --- | --- | --- |
| `layout`, `page`, `Work`, `Log`, `About`, `Footer`, `FieldFigure`, `MarginDoodles`, `Crosshair`, `PhotoCard` | `Header` | `useSyncExternalStore` on scroll |
| `Intro` (server-rendered markup + inline `<script>`, **no hydration needed**) | `Hero` | intro observer → landing state |
| | `CaseStudy`, `MiniCube` | `useScroll`, springs, layout effects |
| | `Reveal` | framer-motion `whileInView` |
| | `Snap` | `ResizeObserver` measurement |
| | `InkClick`, `PenCursor` | global pointer listeners, DOM/canvas |

Rule: keep data-only and layout components on the server; push `"use client"` down to the leaf.

## External libraries

| Package | Used by | Why |
| --- | --- | --- |
| `next` 16.5 | everything | App Router, `next/font`, `next/image`, metadata routes. |
| `react`/`react-dom` 19.3 | everything | `useSyncExternalStore`, server components. |
| `framer-motion` 15 | `Reveal`, `CaseStudy`, `MiniCube` | Scroll-linked `useScroll`/`useSpring`/`useTransform`, `whileInView`, `useReducedMotion`. |
| `tailwindcss` 4 + `@tailwindcss/turbopack` | `globals.css` | Utility CSS; `@theme` tokens. Loaded via Turbopack CSS rule (no PostCSS config). |
| `eslint` 10 + `eslint-config-next` | dev | `npm run lint`. |
| `typescript` 6 | dev | Strict type-check (`noEmit`). |

No animation runtime is used for the Locked baseline: Intro is vanilla JS, Hero/Header are CSS.
No 3D/WebGL: the former three.js planet was removed (Dec 2026).

---

## Current Handoff

_Last updated: 2026-12-19 (cleanup: planet/three, SignatureMark, portrait.png removed; intro hold 200ms)._

**Locked baseline (do not touch without explicit request)**
- Hero (`Hero.tsx`, `MarginDoodles.tsx`, related CSS), Header (`Header.tsx` + `InkSignature`),
  Intro (`Intro.tsx`, `lib/signature.ts`, `.intro*` CSS).

**Flexible (inspiration, may be redesigned within the design system)**
- Work/CaseStudy + MiniCube + FieldFigure, Log, About, Footer/Contact, PenCursor, InkClick.

**Gap vs. CLAUDE.md site structure**
- Planned Home order: **Hero → Work Experience → Projects → Skills → About → Contact**.
  Current order is Hero → Projects → Work log → About → Contact; no Skills section yet.
- `/projects` and `/about` routes do not exist (no filters, GitHub/Live links, languages,
  certificates, cube video modal). `PhotoCard.tsx` is ready for the Polaroid certificates.
- Nav links are in-page anchors; they'll need real routes once pages exist.
- **Final copy/content and header nav link labels** are finalized in a dedicated pass at the end;
  treat current wording as provisional.

**Suggested next section**
- **Work Experience** (currently `Log.tsx`, data `roles` in `site.ts`): redesign it and move it
  directly under the Hero. Then Projects, Skills, About, and finally `/about` and `/projects`.

**Open questions**
1. `PhotoCard.tsx` is unused: keep for the `/about` certificates, or remove?
2. Stale "planet" wording remains in a few code comments (`globals.css`, `FieldFigure.tsx`,
   `Intro.tsx`); tidy them during the next pass on those files.
