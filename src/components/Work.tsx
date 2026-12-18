import { studies } from "@/data/site";
import { CaseStudy } from "./CaseStudy";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl scroll-mt-16 pl-8 pr-5 md:pl-20 md:pr-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 pb-12">
        <div>
          <p className="meta">§ 01</p>
          <h2 id="work-title" className="mt-3 font-serif text-[clamp(2.2rem,4.6vw,3.6rem)] leading-none">
            Field Studies
          </h2>
        </div>
        <p className="max-w-sm text-muted">
          Three systems, each read as problem, thinking and result. The cube beside each one solves itself as you read.
        </p>
      </Reveal>
      {studies.map((s) => (
        <CaseStudy key={s.id} study={s} total={studies.length} />
      ))}
    </section>
  );
}
