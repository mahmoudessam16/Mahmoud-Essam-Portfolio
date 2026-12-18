"use client";

import { useEffect } from "react";

const SVG_NS = "http://www.w3.org/2000/svg";
const INK = "#111111";
const RED = "#b91c1c";

/** A slightly irregular closed blob, so no two drops are identical. */
function blobPath(r: number, points = 9, jitter = 0.16) {
  const pts = Array.from({ length: points }, (_, i) => {
    const a = (i / points) * Math.PI * 2;
    const rr = r * (1 - jitter / 2 + Math.random() * jitter);
    return [22 + Math.cos(a) * rr, 22 + Math.sin(a) * rr];
  });
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  let d = `M${mid(pts[points - 1], pts[0]).map((n) => n.toFixed(2)).join(" ")}`;
  for (let i = 0; i < points; i++) {
    const m = mid(pts[i], pts[(i + 1) % points]);
    d += `Q${pts[i][0].toFixed(2)} ${pts[i][1].toFixed(2)} ${m[0].toFixed(2)} ${m[1].toFixed(2)}`;
  }
  return d + "Z";
}

/**
 * Ink bleed on click: a faint drop of charcoal / dusty-teal ink that soaks
 * into the paper and fades. Pure DOM + Web Animations, removed on finish.
 */
export function InkClick() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onDown = (e: PointerEvent) => {
      if (reduce.matches || e.button !== 0 || !e.isPrimary) return;

      const color = Math.random() < 0.35 ? RED : INK;
      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("viewBox", "0 0 44 44");
      svg.setAttribute("class", "ink-blot");
      svg.setAttribute("aria-hidden", "true");

      const drop = document.createElementNS(SVG_NS, "path");
      drop.setAttribute("d", blobPath(9));
      drop.setAttribute("fill", color);

      const ring = document.createElementNS(SVG_NS, "path");
      ring.setAttribute("d", blobPath(17, 11, 0.12));
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", color);
      ring.setAttribute("stroke-width", "1.1");
      ring.setAttribute("opacity", "0.7");

      svg.append(ring, drop);
      document.body.appendChild(svg);

      const at = `translate(${e.clientX}px, ${e.clientY}px)`;
      const spin = Math.random() * 360;
      const wobble = spin + (Math.random() < 0.5 ? -12 : 12);
      const anim = svg.animate(
        [
          { opacity: 0.18, transform: `${at} rotate(${spin}deg) scale(0.3)` },
          { opacity: 0.14, transform: `${at} rotate(${wobble}deg) scale(0.85)`, offset: 0.45 },
          { opacity: 0, transform: `${at} rotate(${wobble}deg) scale(1.1)` },
        ],
        { duration: 500, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "forwards" },
      );
      const cleanup = () => svg.remove();
      anim.onfinish = cleanup;
      anim.oncancel = cleanup;
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
