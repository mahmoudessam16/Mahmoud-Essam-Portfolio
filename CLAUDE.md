@AGENTS.md

# Mahmoud Essam Portfolio

Next.js 16 App Router · React 19 · Tailwind v4 · TypeScript. One-page notebook portfolio.
Deeper docs (read only when needed):
- `docs/architecture.md`: file tree, data flow, client/server split, libraries, **Current Handoff**.
- `docs/design-system.md`: tokens, type scale, baseline grid, motion, SVG/doodle rules.

## Design status: what is locked
**Locked baseline. Do not restyle, re-time, re-layout or "improve" without an explicit request:**
- **Hero**: `src/components/Hero.tsx` + its CSS in `globals.css` (`.t-hero`, `.hero-toss`,
  `sticker-place`, `.paperclip`/`clip-on`, `.portrait-sticker`, `.tape-label`, `.cv-arrow`,
  `.ink-link`) + `MarginDoodles.tsx` (the Hero's margin sketches).
- **Header**: `src/components/Header.tsx`, including the inline `InkSignature` SVG
  ("M. Essam" cursive, red-ink full stop, underline flourish), the `.header-fade` scroll reveal
  and the small CV tape (`.tape-label-sm`).
- **Intro**: `src/components/Intro.tsx` + `src/lib/signature.ts` (hand-authored Bézier glyphs
  the pen traces) + `.intro*` CSS.

**Flexible (inspiration, not final):** Work/CaseStudy, Log, About, Footer/Contact, MiniCube,
FieldFigure, PenCursor, InkClick, and every page not built yet (`/projects`, `/about`).
They may be redesigned, but must stay inside the theme, grid and type rules below.

## Theme & palette
- Yellow legal-pad notebook. Paper `#FBF1C1`, crisp horizontal ruled lines every `32px`.
- Primary solid ink `#111111`.
- Accent ink `#B91C1C` (tie-matched crimson): sparingly, for key highlights, active tabs, small markers.
- No generic AI-template styling (no gradients-on-cards, glassmorphism, emoji icons, stock SaaS layouts).
- Use tokens (`bg-paper`, `text-ink`, `text-accent`, `text-muted`, `border-rule`…), never raw hex
  in new Tailwind classes. Full token list: `docs/design-system.md`.

## Typography
- One family only: `Plus Jakarta Sans` (`next/font/google`, weights 400–700). Never mix in serif
  or monospace fonts (`--font-serif`/`--font-mono` are aliased to it on purpose).
- Handwriting is **SVG paths, not a font** (Intro, Header signature, favicon). Never add a script font.

## Baseline grid
- Snap all vertical spacing and line heights to strict `32px` increments (`--rule`, `.t-*` classes
  and `<Snap>` in `src/app/globals.css` / `src/components/Snap.tsx`).
- Spacing utilities: only multiples of 8 in Tailwind units → `mt-8`/`pt-16`/`pb-24`… (32/64/96px).
- Every leaf text block gets a `.t-*` class; irregular-height boxes (images, figures) go in `<Snap>`.
- Borders that would add height are drawn as `box-shadow` (`.rule-above`, `.ledger-row`).

## Site structure
- `/` (Home), planned order: Hero → Work Experience → Projects (3 featured) → Skills → About (short) → Contact.
- `/projects`: full project archive with filters, frontend projects, GitHub & Live links.
- `/about`: full story, Al-Azhar Japanese education, languages (`Arabic Native · English B2 ·
  Japanese JLPT N3`), Polaroid certificates (`CS50`, etc.), Rubik's cube video modal.

Current reality (see Handoff): only `/` exists, ordered Hero → Projects (`#work`) → Work log
(`#log`) → About (`#about`) → Contact footer (`#contact`). No Skills section yet.
Final copy and header nav labels are settled in a dedicated content pass at the end.

## Header & meta
- Signature mark: hidden on the Hero, fades in on scroll (>110px) when the header is sticky.
  Spec originally said an `ME` monogram; the locked implementation is `InkSignature`
  ("M. Essam").
- Nav links (`Work`, `Log`, `About`, `Contact`) are `font-semibold`; `Log` hides below `sm`.
- Browser tab title: `Mahmoud Essam` (from `person.name`, template `%s · Mahmoud Essam`).

## Content & data
- All copy lives in `src/data/site.ts`; components only arrange it. Edit copy there, not in JSX.
- Work log facts (`roles` in `src/data/site.ts`):
  - Generator Design Agency: Aug 2026 – Now, full-time.
  - Prismatecs: Nov 2025 – Jun 2026.
  - Gorilla Vibe: Aug – Oct 2025, 3-month project-based contract.
  - ITI: Feb – Jul 2025, MERN trainee, Best Graduation Project.
  - Do NOT include Paysky.

## Engineering rules
- Keep edits minimal and strictly scoped to the requested files; do not rewrite unrelated components.
- Default to Server Components; add `"use client"` only for state, effects, scroll or pointer work.
- Every animation must respect `prefers-reduced-motion` (CSS media query or `useReducedMotion`).
- Animate only `transform`/`translate`/`rotate`/`opacity`/`stroke-dashoffset`.
- Next.js 16 differs from training data: check `node_modules/next/dist/docs/` before using an API.
- Path alias `@/*` → `src/*`. Lint: `npm run lint`. Build check: `npm run build`.

## Commands
```bash
npm run dev     # http://localhost:3000 (Turbopack)
npm run build   # production build
npm run lint    # eslint (next core-web-vitals + typescript)
```
Env: `NEXT_PUBLIC_SITE_URL` sets canonical URL / sitemap (falls back to Vercel URL, then localhost).
