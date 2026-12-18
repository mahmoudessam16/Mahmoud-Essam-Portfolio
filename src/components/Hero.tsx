import { hero, person } from "@/data/site";

export function Hero() {
  const [a, b, c] = hero.headline;
  return (
    <section id="top" className="mx-auto max-w-6xl pl-8 pr-5 pt-16 pb-24 md:pl-20 md:pr-8 md:pt-24 md:pb-32">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <p className="meta">{hero.index} · {person.role}</p>
          <h1 className="mt-6 font-serif text-[clamp(2.5rem,6.2vw,4.9rem)] leading-[1.06] font-normal tracking-[-0.015em] text-ink">
            {a} <em className="text-accent">{b}</em> {c}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted md:text-xl md:leading-9">{hero.sub}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#work" className="group inline-flex items-center gap-3 rounded-[3px] bg-ink px-5 py-3 text-[15px] font-medium text-paper-2 transition-colors hover:bg-accent">
              Read Field Studies
              <span aria-hidden className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <a href="#contact" className="link-ink text-[15px] font-medium text-ink">
              Contact
            </a>
          </div>
        </div>

        <div className="shrink-0 -rotate-2 self-start border border-rule-strong bg-paper-2/80 px-5 py-4 lg:mt-14" aria-label="Location and role">
          <p className="meta text-accent">{person.location} — Full-Stack Engineer</p>
          <div className="my-3 h-px bg-rule-strong" />
          <p className="meta">Field log · 2026</p>
        </div>
      </div>

      <ul className="mt-20 flex flex-wrap gap-2" aria-label="Main stack">
        {hero.stack.map((s) => (
          <li key={s} className="tag">{s}</li>
        ))}
      </ul>
    </section>
  );
}
