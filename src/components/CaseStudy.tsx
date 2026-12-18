"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { Study } from "@/data/site";
import { FieldFigure } from "./FieldFigure";
import { MiniCube } from "./MiniCube";
import { Snap } from "./Snap";

// Each stage is a cube state: scrambled → working → solved.
const STAGES = [
  { mark: "question", state: "Scrambled", title: "The problem" },
  { mark: "hook", state: "Working", title: "The approach" },
  { mark: "check", state: "Solved", title: "The result" },
] as const;

export function CaseStudy({ study }: { study: Study }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);

  // 0 → 1 while this study crosses the reading line (60% down the screen).
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const p = reduce ? scrollYProgress : smooth;

  // Scrambled through the problem, turns while you read the approach, solved at the result.
  const solve = useTransform(p, [0.3, 0.74], [0, 1], { clamp: true });

  useMotionValueEvent(p, "change", (v) => {
    setStep(v < 0.3 ? 0 : v < 0.74 ? 1 : 2);
    setSolved(v >= 0.74);
  });

  const status = STAGES[step].state;

  return (
    <article ref={ref} id={`study-${study.id}`} aria-labelledby={`study-${study.id}-title`} className="relative grid gap-x-12 pt-8 pb-24 lg:grid-cols-[150px_1fr] lg:pt-16 lg:pb-32">
      {/* Divider: project number in the margin, double rule across. */}
      <div className="col-span-full mb-8 flex h-16 items-end gap-5 lg:mb-16 lg:grid lg:grid-cols-[150px_1fr] lg:gap-12">
        <span className="t-h2 text-accent"><span className="sr-only">Project </span>{study.id}</span>
        <span aria-hidden className="study-rule flex-1 self-center" />
      </div>
      {/* The cube: a sticky bar on phones, a sticky margin note on desktop. */}
      <aside className="sticky top-16 z-20 -mx-5 mb-8 flex h-24 items-center gap-5 bg-paper px-5 shadow-[inset_0_-1px_0_var(--color-rule)] lg:top-28 lg:mx-0 lg:mb-0 lg:block lg:h-auto lg:self-start lg:bg-transparent lg:p-0 lg:shadow-none">
        <div className="cube-slot group relative">
          <MiniCube scramble={study.scramble} progress={solve} size={72} />
          <span role="tooltip" className="cube-tip">Scroll to solve — PB 1:24</span>
        </div>
        <div className="lg:mt-8">
          <p className={`meta t-mono flex items-center gap-1.5 transition-colors ${solved ? "text-accent" : "text-muted"}`} aria-live="polite">
            {solved && (
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            {status}
          </p>
          <p className="meta t-mono hidden normal-case text-muted/80 lg:block" title="Scramble in cube notation">
            {study.scramble}
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="max-w-3xl">
          <p className="meta t-mono">
            {study.context} · {study.year}
          </p>
          <h3 id={`study-${study.id}-title`} className="t-h3">{study.title}</h3>
          <p className="t-text mt-8 text-lg text-muted">{study.summary}</p>
          <p className="t-ui mt-8 text-ink">
            <span className="mr-3 text-[12px] leading-none font-semibold tracking-wider text-accent uppercase">Role</span>
            {study.role}
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-2" aria-label="Stack">
            {study.stack.map((s) => (
              <li key={s} className="flex h-8 items-center">
                <span className="tag">{s}</span>
              </li>
            ))}
          </ul>
        </header>

        <ol className="mt-16 max-w-3xl">
          <Step stage={STAGES[0]} active={step >= 0}>
            <p className="t-text text-lg">{study.problem}</p>
          </Step>

          <Step stage={STAGES[1]} active={step >= 1}>
            <p className="t-serif-lead">{study.approach.lead}</p>
            <ul className="mt-8">
              {study.approach.points.map((pt, i) => (
                <li key={pt} className="grid grid-cols-[1.5rem_1fr] gap-x-2">
                  <span className="meta t-mono text-accent">{i + 1}</span>
                  <span className="t-text">{pt}</span>
                </li>
              ))}
            </ul>
          </Step>

          {study.figure && (
            <li className="relative grid grid-cols-[1.75rem_1fr] gap-4 pb-16 md:grid-cols-[2.5rem_1fr] md:gap-6 md:pb-24">
              <span aria-hidden className="leader absolute top-0 bottom-0" />
              <span aria-hidden />
              <Snap>
                <FieldFigure figure={study.figure} id={study.id} tilt={Number(study.id) % 2 ? -0.7 : 0.6} />
              </Snap>
            </li>
          )}

          <Step stage={STAGES[2]} active={step >= 2} last>
            <p className="t-text text-lg">{study.result.lead}</p>
            {/* A ledger: each cell is four rules tall; its lines sit on the rules. */}
            <dl className="mt-8 flex flex-col sm:flex-row">
              {study.result.metrics.map((f) => (
                <div key={f.label} className="ledger-cell flex-1 px-4">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="t-figure block">{f.value}</span>
                    <span className="meta t-mono block">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Step>
        </ol>
      </div>
    </article>
  );
}

function Step({ stage, active, last, children }: { stage: (typeof STAGES)[number]; active: boolean; last?: boolean; children: React.ReactNode }) {
  return (
    <li className={`relative grid grid-cols-[1.75rem_1fr] gap-4 md:grid-cols-[2.5rem_1fr] md:gap-6 ${last ? "" : "pb-16 md:pb-24"}`}>
      {!last && <span aria-hidden className="leader absolute top-11 bottom-3 md:top-12" />}
      <InkMark kind={stage.mark} active={active} />
      <div>
        <h4 className="meta t-mono">
          <span className="text-accent">{stage.title}</span>
        </h4>
        {children}
      </div>
    </li>
  );
}

// Hand-drawn margin marks, 32×32. Slightly uneven on purpose.
const MARKS = {
  question: ["M10.5 11.2C10 6.4 13.6 4.2 17.3 4.6c4 .4 5.8 3.4 5.1 6.6-.6 2.9-3.9 3.9-5.4 6.3-.8 1.3-.7 2.7-.5 4.3", "M16.6 26.6l.25.35"],
  hook: ["M9.2 4.8c-.5 5.8-.4 11.4.8 15.2.9 2.6 3.3 3.3 6.9 3.2l7.6-.2", "M20.6 19.3l4 3.7-3.9 3.6"],
  check: ["M6.4 16.8c2.1 1.7 4.2 4 6.3 7.4C15.4 17.2 19.6 10.6 26 5.4"],
} as const;

/** Faint pencil mark that gets inked over when its stage is reached. */
function InkMark({ kind, active }: { kind: keyof typeof MARKS; active: boolean }) {
  const paths = MARKS[kind];
  // third ink, used sparingly: the "scrambled" question mark is a margin correction
  const ink = kind === "check" ? "var(--color-accent)" : kind === "question" ? "var(--color-ink-red)" : "var(--color-ink)";
  return (
    <svg viewBox="0 0 32 32" className="ink-mark size-7 md:size-9" data-active={active || undefined} aria-hidden>
      <g fill="none" stroke="var(--color-muted)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.35">
        {paths.map((d) => <path key={d} d={d} />)}
      </g>
      <g fill="none" stroke={ink} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {paths.map((d, i) => <path key={d} d={d} pathLength={1} className="ink-stroke" style={{ transitionDelay: `${i * 0.32}s` }} />)}
      </g>
    </svg>
  );
}
