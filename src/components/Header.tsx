import { person } from "@/data/site";
import { Crosshair } from "./Crosshair";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 pl-8 pr-5 md:pl-20 md:pr-8">
        <a href="#top" className="flex items-center gap-2 font-serif text-xl tracking-[0.18em] text-ink" aria-label={`${person.name}, home`}>
          <Crosshair className="size-4 text-accent" />
          {person.mark}
        </a>
        <div className="flex items-center gap-6">
          <span className="meta hidden sm:inline">Field Studies / 2026</span>
          <nav aria-label="Main">
            <ul className="flex gap-4 text-sm sm:gap-6">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
