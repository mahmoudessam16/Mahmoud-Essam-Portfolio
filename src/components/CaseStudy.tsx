"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import type { Study } from "@/data/site";
import { FieldFigure } from "./FieldFigure";
import { MiniCube } from "./MiniCube";

const STEPS = ["The problem", "Thinking & solution", "The result"] as const;

export function CaseStudy({ study, total }: { study: Study; total: number }) {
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

  const status = solved ? "Solved" : step === 0 ? "Scrambled" : "Solving";

  return (
    <article ref={ref} id={`study-${study.id}`} aria-labelledby={`study-${study.id}-title`} className="relative grid gap-x-12 pt-10 pb-24 lg:grid-cols-[150px_1fr] lg:pt-16 lg:pb-36">
      {/* Notebook divider: case number in the margin, double rule across. */}
      <div aria-hidden className="col-span-full mb-10 flex items-center gap-5 lg:mb-14 lg:grid lg:grid-cols-[150px_1fr_auto] lg:gap-12">
        <span className="font-serif text-[2.6rem] leading-none text-accent lg:text-[3.4rem]">{study.id}</span>
        <span className="study-rule flex-1" />
        <span className="meta hidden sm:inline">
          Field study {study.id} of {String(total).padStart(2, "0")}
        </span>
      </div>
      {/* The cube: a sticky bar on phones, a sticky margin note on desktop. */}
      <aside className="sticky top-16 z-20 -mx-5 mb-8 flex items-center gap-5 border-b border-rule bg-paper px-5 py-3 lg:top-28 lg:mx-0 lg:mb-0 lg:block lg:self-start lg:border-0 lg:bg-transparent lg:p-0">
        <div className="cube-slot group relative">
          <MiniCube scramble={study.scramble} progress={solve} size={72} />
          <span role="tooltip" className="cube-tip">Scroll to solve — PB 1:24</span>
        </div>
        <div className="lg:mt-7">
          <p className="meta">
            Step 0{step + 1} <span className="text-rule-strong">/</span> 03
          </p>
          <p className={`mt-1 inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] uppercase transition-colors ${solved ? "text-accent" : "text-muted"}`} aria-live="polite">
            {solved && (
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            {status}
          </p>
          <p className="mt-3 hidden font-mono text-[11px] leading-5 text-muted/80 lg:block" title="Scramble in cube notation">
            {study.scramble}
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="max-w-3xl">
          <p className="meta">
            <span className="text-accent">{study.id} / Field study</span> · {study.context} · {study.year}
          </p>
          <h3 id={`study-${study.id}-title`} className="mt-4 font-serif text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] tracking-[-0.01em]">{study.title}</h3>
          <p className="mt-4 text-lg text-muted">{study.summary}</p>
          <p className="mt-5 font-mono text-xs text-muted">
            <span className="text-ink">Role</span> — {study.role}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
            {study.stack.map((s) => (
              <li key={s} className="tag">{s}</li>
            ))}
          </ul>
        </header>

        <ol className="mt-14 max-w-3xl">
          <Step n={1} active={step >= 0} title={STEPS[0]}>
            <p className="text-[1.15rem] leading-8">{study.problem}</p>
          </Step>

          <Step n={2} active={step >= 1} title={STEPS[1]}>
            <p className="font-serif text-[1.35rem] leading-8 italic">{study.approach.lead}</p>
            <ul className="mt-6 space-y-4">
              {study.approach.points.map((pt, i) => (
                <li key={pt} className="grid grid-cols-[2.25rem_1fr] gap-2 leading-7">
                  <span className="pt-px font-mono text-xs text-accent">{`${study.id}.${i + 1}`}</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Step>

          {study.figure && (
            <li className="relative grid grid-cols-[1.75rem_1fr] gap-4 pb-16 md:grid-cols-[2.5rem_1fr] md:gap-6 md:pb-24">
              <span aria-hidden className="absolute top-0 bottom-0 left-[0.6rem] w-px bg-rule-strong md:left-[1.05rem]" />
              <span aria-hidden />
              <FieldFigure figure={study.figure} id={study.id} tilt={Number(study.id) % 2 ? -0.7 : 0.6} />
            </li>
          )}

          <Step n={3} active={step >= 2} title={STEPS[2]} last>
            <p className="text-[1.15rem] leading-8">{study.result.lead}</p>
            <dl className="mt-8 flex flex-col gap-px overflow-hidden rounded-[3px] border border-rule-strong bg-rule-strong sm:flex-row">
              {study.result.metrics.map((f) => (
                <div key={f.label} className="flex-1 bg-paper-2 px-4 py-4">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-serif text-3xl leading-none">{f.value}</span>
                    <span className="meta mt-2 block normal-case tracking-normal">{f.label}</span>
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

function Step({ n, title, active, last, children }: { n: number; title: string; active: boolean; last?: boolean; children: React.ReactNode }) {
  return (
    <li className={`relative grid grid-cols-[1.75rem_1fr] gap-4 md:grid-cols-[2.5rem_1fr] md:gap-6 ${last ? "" : "pb-16 md:pb-24"}`}>
      {!last && <span aria-hidden className="absolute top-8 bottom-0 left-[0.6rem] w-px bg-rule-strong md:left-[1.05rem]" />}
      <span
        aria-hidden
        className={`grid size-[1.3rem] place-items-center rounded-full border font-mono text-[10px] transition-colors duration-500 md:size-[2.2rem] md:text-xs ${active ? "border-accent bg-accent text-paper-2" : "border-rule-strong bg-paper text-muted"}`}
      >
        {n}
      </span>
      <div>
        <h4 className="meta mb-4 text-accent">
          Step 0{n} — {title}
        </h4>
        {children}
      </div>
    </li>
  );
}
