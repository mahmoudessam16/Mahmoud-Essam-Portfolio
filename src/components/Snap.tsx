"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Pads a block of irregular height (a figure, a photo) up to the next
 * multiple of --rule, so everything after it stays on the ruled lines.
 * Measures the untransformed wrapper, so a child's tilt doesn't count.
 * `step` pads to a multiple of that many rules instead (2 = 64px).
 */
export function Snap({ children, className, step = 1 }: { children: ReactNode; className?: string; step?: number }) {
  const inner = useRef<HTMLDivElement>(null);
  const [pad, setPad] = useState(0);

  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const rule = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--rule")) || 32) * step;
    const update = () => {
      // Exact (fractional) layout height: the element itself is never transformed.
      const h = el.getBoundingClientRect().height;
      const next = Math.ceil(h / rule - 0.001) * rule - h;
      setPad(Math.round(next * 100) / 100);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [step]);

  return (
    <div className={className} style={{ paddingBottom: pad }}>
      <div ref={inner} className="flow-root">
        {children}
      </div>
    </div>
  );
}
