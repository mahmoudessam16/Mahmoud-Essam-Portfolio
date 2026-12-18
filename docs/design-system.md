# Design System: Ink on a Legal Pad

The page is a sheet of yellow legal-pad paper. Everything on it is either **printed type**
(Plus Jakarta Sans), **pen ink** (hand-drawn SVG strokes), or **things stuck on** (sticker,
tape, paperclip, taped photos, stamps). If a new element is none of those, it probably
doesn't belong.

Source of truth: `src/app/globals.css` (`@theme` + component classes). This doc explains it.

## 1. Aesthetic principles
- **Paper first.** Warm yellow ground, blue rules every 32px, one red margin rule on the left
  (`20px` mobile, `56px` md+). Rules are drawn by `.notebook::before` above background layers
  and below content (`.notebook > *` gets `z-index:2`).
- **Two inks + one accent.** Charcoal for nearly everything; crimson only where the eye should
  land (Hero title, key words in headings `<em>`, current-role dot, CTA tape, stamps).
  Target well under ~5–10% red coverage.
- **Physical, not digital.** Hard zero-blur shadows (`3px 3px 0`), slight tilts (−2.5°…+2.5°),
  torn `clip-path` edges, dashed hand-drawn underlines. No blur glows, glass, gradients-as-decor,
  rounded SaaS cards, or emoji/icon-font icons.
- **Imperfect on purpose.** Hand strokes overshoot, loops don't quite close; nothing ruler-straight
  except the paper rules themselves.

## 2. Color tokens

Defined in `@theme` → available as Tailwind utilities (`bg-paper`, `text-accent`, `border-rule`…)
and CSS vars (`var(--color-accent)`).

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `#fbf1c1` | Page ground, `themeColor`, header `bg-paper/85`. |
| `--color-paper-2` | `#fffae3` | Lighter paper: sticker border, cards, ledger cells, text on red/ink. |
| `--color-ink` | `#111111` | Primary text and strokes. |
| `--color-muted` | `#4a4536` | Secondary text, `.meta`. |
| `--color-accent` | `#b91c1c` | Crimson accent (tie-matched to the portrait). |
| `--color-accent-hot` | `#dc2626` | Hover state of red links (`.link-ink`). |
| `--color-ink-red` | `#b91c1c` | Alias of accent (margin marks). Prefer `accent` in new code. |
| `--color-rule` | `rgb(0 71 171 / .22)` | Blue paper rules, header border. |
| `--color-rule-strong` | `rgb(17 17 17 / .55)` | Ink dividers (`.rule-above`, `.study-rule`, ledger). |

Hard-coded exceptions (keep in sync if a token changes): Intro SVG/nib (`#111111`, `#b91c1c`,
`#fbf1c1`), `icon.svg`, InkClick/PenCursor constants, cursor data-URI, paperclip wire
(`#EAB308` gold over ink), MiniCube sticker colours (muted cube palette, its own exception).
Selection: `rgb(185 28 28 / .22)`. Focus ring: `2px solid accent`, offset 3px.

## 3. Typography

- **One family:** Plus Jakarta Sans via `next/font/google` (400/500/600/700, normal + italic),
  exposed as `--font-jakarta` → `--font-sans`. `--font-serif` and `--font-mono` are **aliased to
  sans** so a stray `font-serif`/`font-mono` can't introduce a second family.
- Hierarchy = weight + size + tracking + italic. Secondary words in headings: `<em>` →
  regular/500 italic, often `text-accent`.
- Body: 17px. Uppercase metadata: `.meta` (12px, 500, `0.1em` tracking, muted).

### Where SVG paths replace fonts
Handwriting is **never** a font file. It's hand-authored monoline Bézier paths:

| Where | Source | Notes |
| --- | --- | --- |
| Intro "Mahmoud Essam" | `lib/signature.ts` → `signaturePaths()` | Glyph table `G` (`M a h m o u d E s`), baseline y=108, x-height 26, caps ~54; one continuous stroke per word; slant `skewX(-14)` applied by caller. |
| Header "M. Essam" | `InkSignature` in `Header.tsx` | Same hand, **precomputed** path strings; red `<circle>` full stop; two-stroke underline flourish. |
| Favicon | `app/icon.svg` | Single M stroke + red underline. |

To add a letter to the Intro hand, add a glyph to `G` (segments relative to origin/baseline,
each starting where the previous exits, tangent-continuous joins). Don't do this to the locked
Intro without a request.

## 4. Baseline grid (strict)

`--rule: 32px` drives both the paper and the type.

- **Every block height is a multiple of 32px.** Margins/paddings: `0/8/16/24/32…` Tailwind units
  (= 0/32/64/96/128px). Gaps inside a row may be anything horizontal.
- **Leaf text uses a `.t-*` class.** Each sets `line-height: var(--rule)` (or 2×) and a measured
  `top: var(--shift)` that drops the baseline onto the rule without moving layout.

| Class | Size (mobile → md+) | Line | Use |
| --- | --- | --- | --- |
| `.t-mono` | inherits 11–12px | 32 | dates, captions, meta |
| `.t-mono-lg` | 14–16px | 32 | details, email |
| `.t-ui` | 15px | 32 | buttons, links, skills strip |
| `.t-text` | 17–18px | 32 | body |
| `.t-lead` | 18 → 20px | 32 | lead paragraphs |
| `.t-serif-lead` | 20px italic | 32 | approach lead-ins (name is legacy; still sans) |
| `.t-intro` | 22px | 32 | first About paragraph |
| `.t-figure` | 28px/600 | 32 | metric figures |
| `.t-h3` | 24 → 30px | 32 | case-study titles |
| `.t-h2` | 36 → 52px | 64 | section titles |
| `.t-h1` | 48 → 60px (`.t-h1-compact` 40px <md) | 64 | footer CTA |
| `.t-hero` | 40 → 56 (lg) → 68 (xl), 700 | 64 | Hero name/title only |

- Shifts were measured for Jakarta in Chromium. A new size needs a new measured shift
  (Hero formula: `shift ≈ 31px − 0.4 × size` on a 64px line).
- **Irregular heights** (images, tilted cards, figures) → wrap in `<Snap>` (`step={2}` for 64px).
- **1px lines never add height:** draw them with `box-shadow` (`.rule-above`, `.ledger-row`,
  `.ledger-cell`) or sit them on an existing rule.
- Overhanging elements are allowed if they don't change layout height (e.g. `.tape-label` is 38px
  with `margin-block:-3px` inside a 32px row).
- Header is 64px (`h-16`); sections use `scroll-mt-16`.

## 5. Motion

Principles: motion is **ink and paper physics**: strokes drawn, stickers pressed, ink soaking in.
Short, once, never looping in the reading area.

| Element | Mechanism | Timing |
| --- | --- | --- |
| Intro write | inline rAF script, `stroke-dashoffset` + `getPointAtLength` nib, curvature-aware speed, nib lift arc between words | write 2650ms; click to skip; CSS safety fade at 6s |
| Intro rule | CSS `intro-rule` dash draw | 0.6s |
| Hero portrait | CSS `sticker-place`, `steps(1,end)`: held poses, decaying rock | 2s, after intro ends +120ms |
| Paperclip | CSS `clip-on` slide along its 14° axis | 0.85s @ 2.05s |
| Header mark + CV | `.header-fade` opacity + 4px translate | 0.35s, after scrollY > 110 |
| Section reveals | framer `Reveal`: opacity 0→1, y 14→0, once | 0.7s, ease `[0.22,1,0.36,1]` |
| Case-study cube | `useScroll` → `useSpring` (140/26/0.4) → solve progress 0.3–0.74 | scroll-linked |
| Margin ink marks | `stroke-dashoffset` transition | 0.55s |
| Ink click | WAAPI blot (35% red) | 500ms |
| Pen cursor strokes | canvas; hold 2.1s, fade 0.7s; caps 24 strokes / 600 pts | n/a |
| Hovers | tape un-tilts → ink; `.ink-link` dash fills; `.stamp` offsets; `.btn-ink` ink rises | 0.2–0.35s |

Rules:
- Animate `transform`/`translate`/`rotate`/`opacity`/`stroke-dashoffset`/`background-size` only.
- **Every** animation has a `prefers-reduced-motion` path (CSS `@media` or `useReducedMotion`);
  reduced motion = final state, no movement (Intro hidden, sticker at 2.5°, clip on).
- Don't put filters on moving layers: keep the filter on a static child (see `.portrait-sticker`
  inside `.hero-toss`).
- Pen cursor is fine-pointer only; interactive elements keep `pointer`/`text` cursors and never draw.

## 6. SVG & doodle guidelines (Hero / Header / Intro)

- **Inline SVG only**, `fill="none"`, `stroke="currentColor"` (so hover can recolour),
  `strokeLinecap/Join="round"`, `aria-hidden` unless it carries the name (Intro uses
  `role="img" aria-label`).
- **One pen weight per context:** doodles `1.25px` with `vector-effect: non-scaling-stroke`;
  CV arrow / ink-link underline `1.6`; Intro ink `2.4`; header signature `3.8` (+ `2.2`/`1.2` flourish).
- **Doodles (`MarginDoodles`)**: static (no JS, no animation), `opacity .32`, fixed tilt via
  `--tilt`, placed in `.doodle-layer` (`100svh`, under the rules, scrolls away with the Hero).
  Keep them in the margins/open bands, asymmetric, every path inside its viewBox with room for tilt.
  Current set: Saturn, small 4-point sparkle, faint orbit behind the portrait with a tiny red
  sparkle; plus the red CV arrow and gold paperclip (in `Hero.tsx`). The bottom-left margin is
  intentionally clear.
- **Red in SVG:** a single small hit (signature full stop, sparkle, CV arrow, intro rule at 45%).
- **Handwriting:** slant `-14°`, baseline 108, pen lifts between words; reuse `lib/signature.ts`
  glyph metrics for any new handwritten word so it matches the locked hand.
- **Stuck-on objects** (sticker, paperclip, tape, photo cards): cream `paper-2` frame, 1–1.5px ink
  edge, hard offset shadow `rgb(17 17 17 / .16–.18)`, slight rotation; tape is translucent crimson
  (`rgb(185 28 28 / .55)`).
