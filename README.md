# Mahmoud Essam — Field Studies

A calm, notebook-style portfolio: warm ruled paper, an ink-drawn 3D planet in the margin,
and engineering case studies with a tiny Rubik's cube that solves itself as you read.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20+.

## Where things live

| What | File |
| --- | --- |
| All copy (hero, case studies, about, links) | `src/data/site.ts` |
| Colours, fonts, paper lines, cube & intro styles | `src/app/globals.css` |
| Handwritten intro (≤1.6s, click to skip, reduced-motion aware) | `src/components/Intro.tsx` |
| Ink planet (React Three Fiber + drei, lazy-loaded) | `src/components/planet/` |
| Case study + scroll-driven cube | `src/components/CaseStudy.tsx`, `MiniCube.tsx`, `src/lib/cube.ts` |

### Adding a case study
Add an object to `studies` in `src/data/site.ts`. `scramble` is ordinary cube notation
(`R U F' L …`, quarter turns only). The cube starts in that scramble and plays the exact
inverse as the reader scrolls from *The problem* to *The result*.

### Deploy
Push to GitHub and import the repo on vercel.com/new. Set `NEXT_PUBLIC_SITE_URL`
to your domain so canonical URLs and the sitemap use it.
