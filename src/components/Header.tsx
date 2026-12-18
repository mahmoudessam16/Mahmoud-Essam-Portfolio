"use client";

import { useSyncExternalStore } from "react";
import { person } from "@/data/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#log", label: "Log", wide: true },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

// Wordmark and CV button stay hidden at the very top (the Hero already shows
// the name) and fade in once the page has scrolled a little.
const SHOW_AFTER = 110;
const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
const getScrolled = () => window.scrollY > SHOW_AFTER;
const getServerScrolled = () => false;

// "M. Essam" as an ink signature, in the same hand-authored cursive as the
// intro's handwriting (glyphs from lib/signature.ts, precomputed): baseline
// y = 108, slanted -14° like the intro. Pen lifts between M and Essam.
const SIG_M =
  "M16 105C20 108 24 109 27 108C33 96 40 68 46 58C49 53 54 56 53 66C52 78 50 98 50 107C50 110.5 57 68 67 59C71 55 76 58 75 68C74 78 73 96 74 105C75 109 79 108 83 104";
const SIG_ESSAM =
  "M133 62C129 54 115 54 115 64C115 72 123 76 127 77C115 77 107 84 107 95C107 106 117 109 127 105C131 103 134 100 136 98C140 93 144 85 148 81C150 88 154 96 152 103C150 108 143 108 140 104C144 106 150 107 154 105C156 104 158 102 160 100C164 93 168 85 172 81C174 88 178 96 176 103C174 108 167 108 164 104C168 106 174 107 178 105C180 104 182 102 184 100C188 98 195 86 203 83C195 78 186 86 187 97C188 107 197 108 202 97C203 93 203 87 204 82C203 91 202 102 204 106C205 108 209 108 212 104C215 99 218 87 220 83C221 80 223 81 223 85C223 93 222 102 222 108C224 92 228 81 233 81C237 81 237 86 236 92C236 98 236 103 236 108C238 92 242 81 247 81C251 81 251 86 250 92C249 100 250 106 253 107C255 108 257 106 259 104";

function InkSignature({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 44 272 80"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <g transform="translate(28 0) skewX(-14)">
        <path d={SIG_M} strokeWidth="3.8" />
        <path d={SIG_ESSAM} strokeWidth="3.8" />
        {/* the full stop: a solid drop of red ink */}
        <circle
          cx="94"
          cy="105"
          r="4.6"
          fill="var(--color-accent)"
          stroke="none"
        />
      </g>
      {/* underline flourish: a quick pen sweep, tapering out to the right */}
      <path
        d="M8 118C70 113.5 160 112.5 266 115"
        strokeWidth="2.2"
        opacity="0.85"
      />
      <path
        d="M190 113.6C220 113.6 246 114 266 115"
        strokeWidth="1.2"
        opacity="0.5"
      />
    </svg>
  );
}

export function Header() {
  const show = useSyncExternalStore(subscribe, getScrolled, getServerScrolled);
  const hidden = show ? {} : ({ "aria-hidden": true, tabIndex: -1 } as const);

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-rule bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 pl-8 pr-5 md:pl-20 md:pr-8">
        <a
          href="#top"
          className="header-fade -ml-1 flex items-center text-ink hover:text-accent"
          data-show={show || undefined}
          aria-label={`${person.name} — Home`}
          {...hidden}
        >
          <InkSignature className="h-7.5 w-auto sm:h-8.5" />
        </a>
        <div className="flex items-center gap-2.5 sm:gap-6">
          <nav aria-label="Main">
            <ul className="flex gap-3.5 text-sm font-semibold sm:gap-8">
              {links.map((l) => (
                <li
                  key={l.href}
                  className={"wide" in l ? "hidden sm:list-item" : undefined}
                >
                  <a
                    href={l.href}
                    className="text-ink transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={person.cv}
            download
            className="header-fade tape-label tape-label-sm"
            data-show={show || undefined}
            aria-label="Download CV"
            {...hidden}
          >
            CV
            <svg
              viewBox="0 0 12 12"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M6 1.5v7M3 5.6 6 8.6l3-3M2 10.8h8" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
