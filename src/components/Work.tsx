import { studies } from "@/data/site";
import { CaseStudy } from "./CaseStudy";
import { Reveal } from "./Reveal";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl scroll-mt-16 pl-8 pr-5 md:pl-20 md:pr-8">
      <Reveal className="pb-16">
        <h2 id="work-title" className="t-h2">
          Projects
        </h2>
      </Reveal>
      {studies.map((s) => (
        <CaseStudy key={s.id} study={s} />
      ))}
    </section>
  );
}
