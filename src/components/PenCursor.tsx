"use client";

import { useEffect, useRef } from "react";

const RED = "#b91c1c";
const WIDTH = 2.5;
/** A finished stroke stays put this long, then fades out over FADE ms (~2.8s in all). */
const HOLD = 2100;
const FADE = 700;
/** Caps keep every repaint (fade, scroll) bounded: coords per stroke, strokes on screen. */
const MAX_COORDS = 1200; // 600 points; a longer drag continues as a new stroke
const MAX_STROKES = 24; // oldest is dropped beyond this

/** Anything that should click, select or type, never draw. */
const INTERACTIVE =
  'a, button, input, textarea, select, option, label, summary, video, iframe, [contenteditable="true"], [role="button"], [role="link"], [role="tab"], [data-cursor="pointer"], .intro';

/** Pressing on text selects it as usual; only empty paper starts a stroke. */
const TEXT = "p, h1, h2, h3, h4, h5, h6, li, dt, dd, blockquote, figcaption, td, th, pre, code";
const hasOwnText = (el: Element) =>
  Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());

type Stroke = { pts: number[]; done: number | null };

/**
 * Red-ink pen: hold and drag on the paper to sketch a thin crimson line that
 * fades away by itself. The cursor itself is a native CSS cursor (see
 * globals.css › Pen-nib cursor); this only draws. Desktop / fine pointers
 * only. The canvas never takes pointer events, so clicks and text selection
 * work as usual: a press on text or a control never draws, and a stroke
 * started on empty paper blocks selection only while it is drawn.
 * Points are stored in page coordinates, so the ink stays on the paper as
 * it scrolls.
 *
 * Cheap by design: no loop while idle (the canvas is even display: none).
 * While drawing, each pointer move strokes only the new tip of the line,
 * on a low-latency (desynchronized) canvas; the whole canvas is repainted
 * only while a stroke fades or after a scroll, and strokes / points are
 * capped so that repaint stays small. Pixel ratio is capped at 1.5.
 */
export function PenCursor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!canvas || !fine.matches) return;
    // desynchronized: low-latency canvas (Chrome/Edge) whose ink is shown
    // without waiting on the page's compositor frame, so it keeps up with the nib.
    const ctx = canvas.getContext("2d", { desynchronized: true });
    if (!ctx) return;

    const strokes: Stroke[] = [];
    let live: Stroke | null = null;
    /** How many coords of the live stroke are already on the canvas. */
    let drawn = 0;
    /** Something other than the live stroke's tip changed: repaint all. */
    let full = false;
    let raf = 0;
    let timer = 0;

    // Off-screen until there is ink, so an idle page has no full-viewport layer.
    canvas.style.display = "none";

    const style = () => {
      ctx.strokeStyle = RED;
      ctx.lineWidth = WIDTH;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      style();
      full = true;
      schedule();
    };

    /** Plain polyline from coord `from` on (one segment back, so it joins up). */
    const trace = (pts: number[], from: number, ox: number, oy: number) => {
      const i0 = Math.max(0, from - 2);
      ctx.beginPath();
      ctx.moveTo(pts[i0] - ox, pts[i0 + 1] - oy);
      if (pts.length === 2) ctx.lineTo(pts[0] - ox + 0.01, pts[1] - oy); // a dot
      for (let i = i0 + 2; i < pts.length; i += 2) ctx.lineTo(pts[i] - ox, pts[i + 1] - oy);
      ctx.stroke();
    };

    const frame = (now: number) => {
      raf = 0;
      clearTimeout(timer);
      const ox = window.scrollX;
      const oy = window.scrollY;

      // Drop strokes that have faded out; note what is fading / still holding.
      let fading = false;
      let nextFade = Infinity;
      for (let i = strokes.length - 1; i >= 0; i--) {
        const s = strokes[i];
        if (s.done === null) continue;
        const age = now - s.done;
        if (age >= HOLD + FADE) {
          strokes.splice(i, 1);
          full = true;
        } else if (age > HOLD) fading = true;
        else nextFade = Math.min(nextFade, HOLD - age);
      }

      if (!strokes.length) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        canvas.style.display = "none";
        full = false;
        return; // idle: no loop, no timer
      }

      if (fading || full) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (const s of strokes) {
          const t = s.done === null ? 0 : (now - s.done - HOLD) / FADE;
          ctx.globalAlpha = t > 0 ? 1 - t * t * (3 - 2 * t) : 1; // smoothstep fade
          trace(s.pts, 0, ox, oy);
        }
        ctx.globalAlpha = 1;
        full = false;
        if (live) drawn = live.pts.length;
      } else if (live && drawn < live.pts.length) {
        // Just the new tip of the line being drawn.
        trace(live.pts, drawn, ox, oy);
        drawn = live.pts.length;
      }

      // Keep animating only while something fades; otherwise sleep until the
      // next stroke starts fading (pointer moves and scrolls wake it too).
      if (fading) schedule();
      else if (nextFade < Infinity) timer = window.setTimeout(schedule, nextFade);
    };

    function schedule() {
      if (!raf && strokes.length) raf = requestAnimationFrame(frame);
    }

    const finish = () => {
      if (!live) return;
      live.done = performance.now();
      live = null;
      schedule();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || !e.isPrimary || e.pointerType === "touch") return;
      const t = e.target;
      if (!(t instanceof Element) || t.closest(INTERACTIVE) || t.closest(TEXT) || hasOwnText(t)) return;
      // Like a normal click on blank paper: drop any old selection.
      window.getSelection()?.removeAllRanges();
      live = { pts: [e.pageX, e.pageY], done: null };
      drawn = 0;
      strokes.push(live);
      if (strokes.length > MAX_STROKES) {
        strokes.shift();
        full = true;
      }
      canvas.style.display = "";
      schedule();
    };

    // pointerdown fires first: a stroke on empty paper is not a text selection.
    const onMouseDown = (e: MouseEvent) => {
      if (live) e.preventDefault();
    };

    const onMove = (e: PointerEvent) => {
      if (!live) return;
      // Safety net: if a selection still forms, let it be one and drop the ink.
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed) {
        strokes.splice(strokes.indexOf(live), 1);
        live = null;
        full = true;
        schedule();
        return;
      }
      const events = e.getCoalescedEvents?.() ?? [e];
      for (const ev of events.length ? events : [e]) {
        const n = live.pts.length;
        // Skip sub-pixel jitter.
        if (Math.hypot(ev.pageX - live.pts[n - 2], ev.pageY - live.pts[n - 1]) < 1.5) continue;
        live.pts.push(ev.pageX, ev.pageY);
        if (live.pts.length >= MAX_COORDS) {
          // Flush the tip, close this stroke, carry on from its last point.
          trace(live.pts, drawn, window.scrollX, window.scrollY);
          live.done = performance.now();
          live = { pts: [ev.pageX, ev.pageY], done: null };
          drawn = 2;
          strokes.push(live);
          if (strokes.length > MAX_STROKES) {
            strokes.shift();
            full = true;
          }
        }
      }
      // Ink the new tip right away (no wait for the next frame); a pending
      // full repaint (scroll / fade) redraws it anyway.
      if (live && !full && drawn < live.pts.length) {
        trace(live.pts, drawn, window.scrollX, window.scrollY);
        drawn = live.pts.length;
      }
      schedule(); // fades, scroll repaints and cleanup stay on one rAF per frame
    };

    // Ink is stored in page coordinates: a scroll moves all of it.
    const onScroll = () => {
      if (!strokes.length) return;
      full = true;
      schedule();
    };

    const onFine = () => {
      if (fine.matches) return;
      strokes.length = 0;
      live = null;
      cancelAnimationFrame(raf);
      raf = 0;
      clearTimeout(timer);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      canvas.style.display = "none";
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    window.addEventListener("blur", finish);
    fine.addEventListener("change", onFine);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      window.removeEventListener("blur", finish);
      fine.removeEventListener("change", onFine);
    };
  }, []);

  return <canvas ref={ref} className="pen-canvas" aria-hidden />;
}
