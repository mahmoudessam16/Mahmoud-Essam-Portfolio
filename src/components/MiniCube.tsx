"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { type MotionValue, useMotionValueEvent } from "framer-motion";
import { parse, solveStates, transformsAt, type Vec } from "@/lib/cube";

// Muted, paper-friendly versions of the classic cube colours.
// Coordinates are CSS: −y is up, +z faces the reader.
const STICKERS: Record<string, string> = {
  "1,0,0": "#c2503f", // right  — red
  "-1,0,0": "#dc8a3e", // left   — orange
  "0,-1,0": "#fdfbf6", // up     — white
  "0,1,0": "#e4bf45", // down   — yellow
  "0,0,1": "#5f9a63", // front  — green
  "0,0,-1": "#3f72a6", // back   — blue
};

const FACES: { n: Vec; t: string }[] = [
  { n: [1, 0, 0], t: "rotateY(90deg)" },
  { n: [-1, 0, 0], t: "rotateY(-90deg)" },
  { n: [0, -1, 0], t: "rotateX(90deg)" },
  { n: [0, 1, 0], t: "rotateX(-90deg)" },
  { n: [0, 0, 1], t: "" },
  { n: [0, 0, -1], t: "rotateY(180deg)" },
];

type Props = {
  scramble: string;
  /** 0 = scrambled, 1 = solved */
  progress: MotionValue<number>;
  size?: number;
};

export function MiniCube({ scramble, progress, size = 60 }: Props) {
  const unit = size / 3;
  const { solution, states } = useMemo(() => solveStates(parse(scramble)), [scramble]);
  const initial = useMemo(() => transformsAt(0, solution, states, unit), [solution, states, unit]);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  // Write transforms straight to the DOM: no React re-render while scrolling.
  const paint = (t: number) => {
    const tf = transformsAt(t, solution, states, unit);
    for (let i = 0; i < tf.length; i++) {
      const el = refs.current[i];
      if (el) el.style.transform = tf[i];
    }
  };
  useMotionValueEvent(progress, "change", paint);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => paint(progress.get()), []);

  return (
    <div className="cube-stage" style={{ width: size, height: size }} aria-hidden>
      <div className="cube-body">
        {states[0].map((c, i) => (
          <div
            key={c.home.join()}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="cubie"
            style={{ width: unit, height: unit, margin: -unit / 2, transform: initial[i] }}
          >
            {FACES.map(({ n, t }) => {
              const outer = n.some((v, a) => v !== 0 && v === c.home[a]);
              return (
                <div key={n.join()} className="cubie-face" style={{ transform: `${t} translateZ(${unit / 2}px)` }}>
                  {outer && <span style={{ background: STICKERS[n.join()] }} />}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
