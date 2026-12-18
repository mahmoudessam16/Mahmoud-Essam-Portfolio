import { about } from "@/data/site";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="rule-above mx-auto max-w-6xl scroll-mt-16 pl-8 pr-5 pt-16 pb-24 md:pl-20 md:pr-8 md:pt-24 md:pb-32">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[150px_1fr]">
        <div className="max-w-3xl lg:col-start-2">
          <Reveal>
            <h2 id="about-title" className="t-h2">
              {about.title}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="mt-8 space-y-8">
            {about.paragraphs.map((t, i) => (
              <p key={i} className={i === 0 ? "t-intro" : "t-text text-lg"}>
                {t}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.14}>
            <dl className="rule-above mt-16 grid gap-x-8 pt-8 sm:grid-cols-2 lg:grid-cols-[auto_1fr] lg:gap-x-14">
              {about.meta.map((m) => (
                <div key={m.k} className="flex gap-3 text-[14px]">
                  <dt className="meta t-mono w-20 shrink-0">{m.k}</dt>
                  <dd className="t-mono-lg text-ink lg:whitespace-nowrap">{m.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
