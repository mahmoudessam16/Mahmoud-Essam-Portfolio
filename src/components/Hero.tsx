"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { hero, person, portrait } from "@/data/site";
import { Snap } from "./Snap";

/* A plain wire paperclip, opening at the bottom: inner loop (x 8–16),
   big bottom loop, outer loop (x 4–20). "front" is only the inner loop,
   the part that sits over the photo; "back" is the whole wire. */
const CLIP_WIRE = "M8 40V12a4 4 0 0 1 8 0v40a6 6 0 0 1-12 0V8a8 8 0 0 1 16 0v28";
const CLIP_FRONT = "M8 40V12a4 4 0 0 1 8 0v30";

function Paperclip({ part }: { part: "back" | "front" }) {
  const d = part === "front" ? CLIP_FRONT : CLIP_WIRE;
  return (
    <svg viewBox="1 -3 22 64" className={`paperclip paperclip-${part}`} fill="none" strokeLinecap="round" aria-hidden>
      <path d={d} stroke="#111111" strokeWidth="3.6" />
      <path d={d} stroke="#EAB308" strokeWidth="2" />
    </svg>
  );
}

// Baseline grid: see globals.css › Baseline grid. Every block here is a
// multiple of --rule tall and uses a .t-* type style, so its baselines
// sit on the ruled lines.
export function Hero() {
  const [name, title] = hero.heading;

  // Portrait toss-in: it waits off to the right (globals.css › .hero-toss)
  // until the intro has fully gone (html[data-intro="off"], set by Intro.tsx
  // after its fade, on a click-skip, or at boot for reduced motion), then
  // lands one frame + 120ms later so the slide is actually seen.
  const [landed, setLanded] = useState(false);
  useEffect(() => {
    const d = document.documentElement;
    let raf = 0;
    let delay = 0;
    let fallback = 0;
    const land = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        delay = window.setTimeout(() => setLanded(true), 120);
      });
    };
    const mo = new MutationObserver(() => {
      if (d.dataset.intro === "off") land();
    });
    if (d.dataset.intro === "off") land();
    else {
      mo.observe(d, { attributes: true, attributeFilter: ["data-intro"] });
      // Safety net: if the intro script never runs, its CSS fade ends at 6.45s.
      fallback = window.setTimeout(land, 6500);
    }
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(delay);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section id="top" className="mx-auto max-w-6xl pl-8 pr-5 pt-8 pb-16 md:pl-20 md:pr-8 md:pb-24">
      {/* Same container + padding as the header. One rule under the header,
          so the Hero is anchored right away. */}
      <Snap step={2}>
        {/* Both columns are padded to 64px steps, so centring them against
            each other moves either one by whole rules. */}
        <div className="grid items-center gap-x-12 gap-y-16 md:grid-cols-[1fr_auto]">
          {/* md+: nudged up one rule (a whole 32px, so baselines stay on the
              lines) to sit level with the portrait; position only, layout untouched. */}
          <Snap step={2} className="min-w-0 md:relative md:-top-8">
            <h1 className="t-hero text-ink">
              <span className="block">{name}</span>
              <em className="block text-accent">{title}</em>
            </h1>

            <p className="t-lead mt-8 max-w-xl text-muted">{hero.sub}</p>

            <div className="relative mt-8 flex h-8 items-center gap-x-10">
              <a href={person.cv} download className="tape-label">
                Download CV
              </a>
              {/* A simple red-ink arrow: starts above, left of the tape, and
                  curves down and right into its left end. xl+ only: below that
                  the column has no room on its left. */}
              <svg viewBox="0 0 56 48" className="cv-arrow hidden xl:block" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M8.4 4.2C6 16 12 28.6 24.4 34C31 36.8 38.6 37.6 47.6 36.8" />
                <path d="M40.4 31C43.4 32.8 45.6 34.6 48 36.8C44.8 38.2 42 40 39.4 42.6" />
              </svg>
              <a href="#contact" className="ink-link">
                Contact
                <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden>
                  <path d="M1 5.2C18 3 34 6.4 52 4.4S84 2.6 99 4.8" />
                </svg>
              </a>
            </div>

            {/* Editorial skills strip: one line, small red-ink dots between. */}
            <ul className="t-ui mt-16 flex flex-wrap items-center font-semibold text-ink" aria-label="Core skills">
              {hero.stack.map((s, i) => (
                <li key={s} className="flex items-center">
                  {i > 0 && <span className="mx-3.5 size-1 rounded-full bg-accent" aria-hidden />}
                  {s}
                </li>
              ))}
            </ul>
          </Snap>

          {/* Cut-out portrait sticker, centred against the text: 256 → 320 → 360px
              (about 22% up on desktop). mr: the tilt pushes its corner out. */}
          <Snap step={2} className="w-64 max-w-full md:mr-3 md:justify-self-end lg:w-80 xl:w-90">
            {/* Outer layer moves; the filtered sticker inside is painted once.
                The paperclip is split around it: back wire under the cutout,
                inner loop over it, so it reads as clipped onto the right
                shoulder's edge (placed in globals.css › Paperclip). */}
            <div className={landed ? "hero-toss is-landed" : "hero-toss"}>
              <Paperclip part="back" />
              <Paperclip part="front" />
              <div className="portrait-sticker">
                {portrait.image && (
                  <Image
                    src={portrait.image.src}
                    width={portrait.image.width}
                    height={portrait.image.height}
                    alt={portrait.alt}
                    sizes="(min-width: 1280px) 360px, (min-width: 1024px) 320px, 256px"
                    priority
                    className="h-auto w-full"
                  />
                )}
              </div>
            </div>
          </Snap>
        </div>
      </Snap>
    </section>
  );
}
