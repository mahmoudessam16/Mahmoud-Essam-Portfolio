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
    <footer id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-16 border-t border-rule-strong pl-8 pr-5 pt-16 md:pl-20 md:pr-8 md:pt-24">
      <div className="grid gap-12 lg:grid-cols-[150px_1fr] lg:gap-x-12">
        <p className="meta">§ 03</p>
        <Reveal className="max-w-3xl">
          <h2 id="contact-title" className="font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.08]">
            Got a complex problem to untangle? <em className="text-accent">Let&apos;s talk.</em>
          </h2>
          <a href={`mailto:${person.email}`} className="link-ink mt-8 inline-block font-mono text-[15px] text-ink sm:text-base">
            {person.email}
          </a>
          <ul className="mt-10 flex flex-wrap gap-3">
            {stamps.map((s, i) => (
              <li key={s.label} style={{ transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}>
                <a className="stamp" href={s.href} {...(s.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {s.label}
                  <span aria-hidden>{s.label === "Email" ? "→" : "↗"}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-rule py-8">
        <p className="meta flex items-center gap-2">
          <Crosshair className="size-3.5 text-accent" /> {person.fullName} · {person.location}
        </p>
        <p className="meta">End of entry · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
