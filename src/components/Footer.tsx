import { person } from "@/data/site";
import { Crosshair } from "./Crosshair";
import { Reveal } from "./Reveal";

const stamps = [
  { label: "Email", href: `mailto:${person.email}` },
  { label: "GitHub", href: person.github, ext: true },
  { label: "LinkedIn", href: person.linkedin, ext: true },
  { label: "Résumé", href: person.cv, ext: true },
];

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="rule-above mx-auto max-w-6xl scroll-mt-16 pl-8 pr-5 pt-16 md:pl-20 md:pr-8 md:pt-24">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[150px_1fr]">
        <Reveal className="max-w-3xl lg:col-start-2">
          <h2 id="contact-title" className="t-h1">
            Got a complex problem to untangle? <em className="text-accent">Let&apos;s talk.</em>
          </h2>
          <p className="t-mono-lg mt-8 text-[15px] sm:text-base">
            <a href={`mailto:${person.email}`} className="link-ink text-ink">
              {person.email}
            </a>
          </p>
          {/* Each stamp sits in a two-rule row, so wrapped rows stay on the grid. */}
          <ul className="mt-8 flex flex-wrap gap-x-3">
            {stamps.map((s, i) => (
              <li key={s.label} className="flex h-16 items-center" style={{ transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}>
                <a className="stamp" href={s.href} {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {s.label}
                  <span aria-hidden>{s.label === "Email" ? "→" : "↗"}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="rule-above mt-32 flex flex-wrap items-center justify-between gap-x-4 py-8">
        <p className="meta t-mono">
          <Crosshair className="mr-2 inline-block size-3.5 align-[-2px] text-accent" />
          {person.fullName} · {person.location}
        </p>
        <p className="meta t-mono">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
