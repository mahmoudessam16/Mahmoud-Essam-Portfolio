import { person, roles } from "@/data/site";
import { Reveal } from "./Reveal";

/*
 * Work log: a notebook ledger, typography only. Each row starts on a
 * ruled line (its faint divider is drawn on that rule) and is whole rules
 * tall: two lines of text plus one blank rule. See globals.css › Baseline grid.
 */
export function Log() {
  return (
    <section id="log" aria-labelledby="log-title" className="rule-above mx-auto max-w-6xl scroll-mt-16 pl-8 pr-5 pt-16 pb-24 md:pl-20 md:pr-8 md:pt-24 md:pb-32">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[150px_1fr]">
        <div className="min-w-0 max-w-4xl lg:col-start-2">
          <Reveal>
            <h2 id="log-title" className="t-h2">
              Work <em className="text-accent">log</em>
            </h2>
          </Reveal>

          <ol className="mt-8">
            {roles.map((r) => (
              <li key={r.company} className="ledger-row grid gap-x-8 pb-8 sm:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr] lg:gap-x-7">
                <div className="meta text-ink">
                  <p className="t-mono text-muted">
                    {r.start} <span className="text-rule-strong">—</span>{" "}
                    {r.current ? (
                      <span className="text-ink">
                        <span aria-hidden className="mr-1.5 inline-block size-[5px] rounded-full bg-ink-red align-[2px]" />
                        {r.end}
                      </span>
                    ) : (
                      r.end
                    )}
                  </p>
                  <p className="t-mono text-muted/70">{r.mode}</p>
                </div>
                <div className="min-w-0">
                  <h3 className="t-text text-lg font-medium text-ink">
                    {r.company} <span className="text-rule-strong">—</span> <em className="text-muted">{r.role}</em>
                  </h3>
                  <p className="t-text text-muted">{r.impact}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="ledger-row flex h-8 justify-end">
            <a href={person.cv} target="_blank" rel="noopener noreferrer" className="t-ui link-ink group text-accent transition-colors hover:text-ink">
              View full résumé <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
