import { about } from "@/data/site";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-16 border-t border-rule-strong pl-8 pr-5 pt-16 pb-24 md:pl-20 md:pr-8 md:pt-24 md:pb-32">
      <div className="grid gap-12 lg:grid-cols-[150px_1fr] lg:gap-x-12">
        <p className="meta">§ 02</p>
        <div className="max-w-3xl">
          <Reveal>
            <h2 id="about-title" className="font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05]">
              {about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="mt-10 space-y-6 text-[1.15rem] leading-8">
            {about.paragraphs.map((t, i) => (
              <p key={i} className={i === 0 ? "font-serif text-[1.45rem] leading-9" : undefined}>
                {t}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="mt-12 grid gap-x-8 gap-y-5 border-t border-rule-strong pt-8 sm:grid-cols-2">
              {about.meta.map((m) => (
                <div key={m.k} className="flex items-baseline gap-3 font-mono text-[13px]">
                  <dt className="w-20 shrink-0 tracking-[0.1em] text-muted uppercase">{m.k}</dt>
                  <dd className="text-ink">{m.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
