// "Mahmoud Essam" as monoline cursive: one continuous stroke per word, so a
// pen can trace it. Hand-authored cubic Béziers in an unslanted frame (the
// slant is applied by the caller). Baseline at y = 108, x-height 26,
// ascenders/capitals ~54. Each letter starts where the previous one exits.

export const BASELINE = 108;

type Glyph = { w: number; segs: number[][] };

// Each seg: [c1x, c1y, c2x, c2y, x, y], relative to (letter origin, baseline).
const G: Record<string, Glyph> = {
  // M: every join is tangent-continuous (rounded turns at the baseline, no
  // hairpin cusps), so the pen draws it as one flowing stroke without stalling.
  // M: { w: 79, segs: [[6,-12,13,-40,19,-50],[22,-55,27,-52,26,-42],[25,-30,23,-10,23,-1],[23,2.5,30,-40,40,-49],[44,-53,49,-50,48,-40],[47,-30,46,-10,46,-1],[46,2.5,53,-40,63,-49],[67,-53,72,-50,71,-40],[70,-30,69,-12,70,-3],[71,1,75,0,79,-4]] },
  M: {
    w: 60,
    segs: [
      [-10, -8, -4, 1, 2, -2],
      [5, -4, 8, -12, 10, -22],
      [14, -34, 18, -44, 23, -50],
      [26, -54, 31, -51, 30, -41],
      [29, -29, 27, -10, 27, -1],
      [27, 2.5, 34, -40, 44, -49],
      [48, -53, 53, -50, 52, -40],
      [51, -30, 50, -12, 51, -3],
      [52, 1, 56, 0, 60, -4],
    ],
  },
  a: {
    w: 28,
    segs: [
      [4, -10, 11, -22, 19, -25],
      [11, -30, 2, -22, 3, -11],
      [4, -1, 13, 0, 18, -11],
      [19, -15, 19, -21, 20, -26],
      [19, -17, 18, -6, 20, -2],
      [21, 0, 25, 0, 28, -4],
    ],
  },
  h: {
    w: 38,
    segs: [
      [6, -14, 14, -40, 16, -52],
      [17, -61, 11, -62, 10, -53],
      [9, -38, 9, -18, 9, 0],
      [11, -16, 18, -27, 24, -27],
      [29, -27, 29, -20, 28, -14],
      [27, -8, 27, -3, 30, -1],
      [32, 0, 35, -1, 38, -4],
    ],
  },
  m: {
    w: 47,
    segs: [
      [3, -9, 6, -21, 8, -25],
      [9, -28, 11, -27, 11, -23],
      [11, -15, 10, -6, 10, 0],
      [12, -16, 16, -27, 21, -27],
      [25, -27, 25, -22, 24, -16],
      [24, -10, 24, -5, 24, 0],
      [26, -16, 30, -27, 35, -27],
      [39, -27, 39, -22, 38, -16],
      [37, -8, 38, -2, 41, -1],
      [43, 0, 45, -2, 47, -4],
    ],
  },
  o: {
    w: 25,
    segs: [
      [4, -10, 10, -23, 16, -26],
      [8, -28, 2, -18, 3, -10],
      [4, -1, 14, 0, 17, -10],
      [19, -18, 18, -26, 14, -26],
      [17, -23, 21, -23, 25, -24],
    ],
  },
  u: {
    w: 26,
    segs: [
      [3, -24, 3, -19, 3, -12],
      [3, -3, 11, 0, 15, -8],
      [17, -13, 18, -21, 18, -26],
      [17, -16, 17, -6, 19, -2],
      [21, 0, 24, -1, 26, -4],
    ],
  },
  d: {
    w: 31,
    segs: [
      [4, -10, 11, -22, 19, -25],
      [11, -30, 2, -22, 3, -11],
      [4, -1, 13, 0, 18, -11],
      [20, -25, 21, -42, 22, -54],
      [22, -36, 20, -14, 21, -3],
      [22, 1, 27, 0, 31, -7],
    ],
  },
  E: {
    w: 33,
    segs: [
      [26, -54, 12, -54, 12, -44],
      [12, -36, 20, -32, 24, -31],
      [12, -31, 4, -24, 4, -13],
      [4, -2, 14, 1, 24, -3],
      [28, -5, 31, -8, 33, -10],
    ],
  },
  s: {
    w: 24,
    segs: [
      [4, -15, 8, -23, 12, -27],
      [14, -20, 18, -12, 16, -5],
      [14, 0, 7, 0, 4, -4],
      [8, -2, 14, -1, 18, -3],
      [20, -4, 22, -6, 24, -8],
    ],
  },
};

const n = (v: number) => +v.toFixed(1);

function word(text: string, x0: number) {
  let d = "";
  let o = x0;
  for (const ch of text) {
    const g = G[ch];
    for (const s of g.segs)
      d += `C${n(o + s[0])} ${n(BASELINE + s[1])} ${n(o + s[2])} ${n(BASELINE + s[3])} ${n(o + s[4])} ${n(BASELINE + s[5])}`;
    o += g.w;
  }
  return { d, end: o };
}

/** The two pen strokes, in writing order. The pen lifts between them. */
export function signaturePaths(x0 = 60, gap = 22): string[] {
  const first = word("Mahmoud", x0);
  const x1 = first.end + gap;
  const second = word("Essam", x1);
  return [
    `M${x0} ${BASELINE}${first.d}`,
    `M${x1 + 30} ${BASELINE - 46}${second.d}`,
  ];
}
