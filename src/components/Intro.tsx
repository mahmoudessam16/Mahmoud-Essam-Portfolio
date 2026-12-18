"use client";

import { useEffect } from "react";

// Server-rendered and pure CSS, so it plays before React has even loaded.
// A head script hides it on repeat visits and for reduced motion; this
// component only adds click-to-skip and removes it once it has faded.
export function Intro({ name }: { name: string }) {
  useEffect(() => {
    try {
      sessionStorage.setItem("fs-intro", "1");
    } catch {}
  }, []);

  const close = () => {
    document.documentElement.dataset.intro = "off";
  };

  return (
    <div className="intro" onClick={close} onAnimationEnd={(e) => e.target === e.currentTarget && close()} role="presentation">
      <svg viewBox="0 0 600 150" className="w-[min(88vw,640px)]" aria-hidden>
        <defs>
          <clipPath id="intro-clip">
            <rect className="intro-sweep" x="34" y="0" width="532" height="150" style={{ transformBox: "fill-box", transformOrigin: "left" }} />
          </clipPath>
        </defs>
        <line className="intro-rule" x1="20" y1="112" x2="580" y2="112" pathLength={1} stroke="#4a6f8a" strokeOpacity="0.45" strokeWidth="1" />
        <text className="intro-text" x="44" y="104" fontSize="78" clipPath="url(#intro-clip)">
          {name}
        </text>
        <g className="intro-nib">
          <g transform="translate(40 104) rotate(-35)">
            <path d="M0 0 L-5 -16 L-3 -40 L3 -40 L5 -16 Z" fill="#1e242b" />
            <path d="M0 0 L0 -14" stroke="#f6f3ec" strokeWidth="0.8" />
            <circle cx="0" cy="-17" r="1.6" fill="#f6f3ec" />
          </g>
        </g>
      </svg>
      <span className="meta absolute bottom-8">Click to skip</span>
    </div>
  );
}
