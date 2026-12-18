import type { CSSProperties, ReactNode } from "react";

/*
 * Ballpoint sketches around the Hero: a Saturn, a chess knight and a
 * 4-point sparkle, plus the faint orbit behind the portrait (with a tiny
 * red sparkle on it).
 * Drawn loose on purpose: uneven curves, loops that don't quite close,
 * small pen overshoots at the ends of strokes; nothing ruler-straight.
 * Plain inline SVG, no JS, no animation: still ink at a fixed tilt
 * (see globals.css › Margin doodles). They sit under the ruled lines,
 * like ink on the paper, and scroll away with the Hero. Placed loosely and
 * asymmetrically: Saturn + sparkle in the open band above the headline,
 * the knight low in the left gutter, and the orbit behind
 * the portrait.
 * Every path stays inside its viewBox (the SVGs clip), with room for its tilt.
 * Tops are px from the page top (the Hero starts one rule under the header);
 * lefts track the 72rem column (50% ± 576px).
 */
const RED = "var(--color-accent)";
const PAPER = "var(--color-paper)";

type Doodle = {
  name: string;
  pos: CSSProperties;
  w: number;
  /** tilt in degrees */
  tilt: number;
  view: string;
  opacity?: number;
  className: string;
  svg: ReactNode;
};

/** A quick 4-point sparkle: four uneven arms, the last one overshooting. */
const SPARKLE =
  "M12 2.5C12.7 7.6 14.2 10.4 20.6 12.1C14.4 13.5 12.9 16.1 11.7 21.7C11.1 16.3 9.5 13.6 3.3 12.5C9.5 10.7 11.4 8 12.3 1.7";

const doodles: Doodle[] = [
  {
    name: "saturn",
    // the open band above the headline
    pos: { left: "calc(50% - 300px)", top: 76 },
    w: 132,
    tilt: -9,
    view: "0 0 120 120",
    opacity: 0.36,
    className: "hidden xl:block",
    svg: (
      <>
        <g transform="rotate(-18 60 60)">
          {/* back half of the ring, then the body (paper-filled, hides it), then the wobbly front half */}
          <path d="M10.4 61C14.6 52.4 36.4 46.2 60 46.6C85.6 47.2 107.4 52.6 110.4 59.2" />
          <path
            d="M61 35.4C74.2 34.8 84.8 45.2 84.2 59.6C83.6 73.6 72.6 84.8 59 84.2C45.4 83.6 35.4 72.2 36 58.4C36.6 44.8 47 35 62.8 36.8"
            fill={PAPER}
          />
          <path d="M110.4 59.2C112.2 68.4 88.4 74.8 59.4 74.2C32.4 73.6 8.2 68.4 10 61.6C10.8 58.2 16.4 55.6 22.6 54.2" />
          <path d="M42 51.6C49 53.4 60.6 54 72.4 52.2" opacity="0.6" />
        </g>
        {/* two quick hatch strokes on the shadow side */}
        <path
          d="M66.4 79.2C69.6 76.4 72.4 73.6 74.8 70.6M61.2 82.6C65.6 79.2 70 75 73.6 70.4"
          opacity="0.6"
        />
        {/* a red moon on a dotted path */}
        <path
          d="M85.6 17.4C91.4 18.2 96.6 21.4 99.8 26"
          strokeDasharray="1.5 3.5"
        />
        <path
          d="M103.4 27.6C105.8 27.8 107 30 106.4 32.2C105.6 34.6 102.4 35 101 33.2C99.6 31.2 101 27.8 104 27.8"
          stroke={RED}
          fill={RED}
          fillOpacity="0.3"
        />
      </>
    ),
  },
  {
    name: "sparkle by saturn",
    pos: { left: "calc(50% - 340px)", top: 100 },
    w: 18,
    tilt: 6,
    view: "0 0 24 24",
    opacity: 0.34,
    className: "hidden xl:block",
    svg: <path d={SPARKLE} stroke={RED} />,
  },
  {
    name: "orbit behind the portrait",
    // the only orbit: one wide, very faint ellipse centred on the xl portrait
    // (360 × 651 at 50% + 172…532px), so it peeks out from behind the sticker
    pos: { left: "calc(50% + 122px)", top: 328 },
    w: 460,
    tilt: -16,
    view: "0 0 200 80",
    opacity: 0.28,
    className: "hidden xl:block",
    svg: (
      <>
        <ellipse cx="100" cy="40" rx="96" ry="30" strokeDasharray="3 6" />
        {/* a tiny red 4-point sparkle on the orbit (the Hero's sparkle, ~8 units wide) */}
        <path
          d={SPARKLE}
          transform="translate(7.8 41.8) scale(0.35)"
          stroke={RED}
        />
      </>
    ),
  },
  // {
  //   name: "chess knight",
  //   // lower-left open margin, well clear of the text column
  //   pos: { left: "max(48px, calc(50% - 632px))", top: 536 },
  //   w: 44,
  //   tilt: -6,
  //   view: "0 0 48 76",
  //   opacity: 0.36,
  //   className: "hidden xl:block",
  //   svg: (
  //     <>
  //       <svg
  //         xmlns="http://www.w3.org/2000/svg"
  //         width="6em"
  //         height="6em"
  //         viewBox="0 0 640 640"
  //       >
  //         <path
  //           fill="currentColor"
  //           d="M328 32c110.5 0 200 89.5 200 200v127.7c0 18.9-6.1 37.1-17.2 52.2l-5.1 6.2l-36.3 40.7l32.1 40.2c6.7 8.4 10.4 18.8 10.4 29.6l-.2 4.8c-2.4 23.9-22.6 42.5-47.1 42.5H175.4l-4.8-.2c-23.9-2.4-42.5-22.6-42.5-47.1c0-10.8 3.7-21.2 10.4-29.6l37.6-47v-24.3c0-24.3 10.1-47.6 27.8-64.2l63.5-59.5H250l-.2.2c-20.3 20.3-49.6 28.2-77.1 21.1l-5.5-1.6c-30.9-10.3-52.3-38-54.9-70.1l-.2-6.4v-1.4c0-19.7 7.1-38.8 19.9-53.8l76.1-88.8V56.1l.1-2.5C209.4 41.4 219.6 32 232 32zM176.7 528h286.6l-38.4-48H215l-38.4 48zM256 112c0 5.7-2.1 11.3-5.8 15.6l-81.9 95.5c-5.3 6.3-8.3 14.3-8.3 22.6v1.4l.4 5.2c1.9 11.9 10.3 21.9 21.9 25.8l4.5 1.1c10.5 1.9 21.3-1.4 29-9l7.2-7.2l3.7-3c3.9-2.6 8.5-4 13.3-4h88c9.8 0 18.7 6 22.3 15.2s1.3 19.6-5.9 26.3l-107.8 101c-8.1 7.6-12.7 18.1-12.7 29.2v4.3h205.2l40.7-45.8l2.3-2.8c5.1-6.8 7.8-15.2 7.8-23.7L480 232c0-83.9-68.1-152-152-152h-72zm32 72c-13.3 0-24-10.7-24-24s10.7-24 24-24s24 10.7 24 24s-10.7 24-24 24"
  //           stroke-width="20"
  //           stroke="currentColor"
  //         />
  //       </svg>
  //     </>
  //   ),
  // },
];

export function MarginDoodles() {
  return (
    <div className="doodle-layer" aria-hidden>
      {doodles.map((dd) => {
        const [, , vw, vh] = dd.view.split(" ").map(Number);
        return (
          <svg
            key={dd.name}
            viewBox={dd.view}
            width={dd.w}
            height={(dd.w * vh) / vw}
            className={`doodle ${dd.className}`}
            style={
              {
                ...dd.pos,
                opacity: dd.opacity,
                "--tilt": `${dd.tilt}deg`,
              } as CSSProperties
            }
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {dd.svg}
          </svg>
        );
      })}
    </div>
  );
}
