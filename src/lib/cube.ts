// A tiny, honest 3×3 Rubik's cube model: 26 cubies, each with a position
// and an orientation. Coordinates follow CSS: x → right, y → down, z → viewer.
// We only ever need three things: scramble it, undo the scramble one turn at
// a time, and read each cubie's transform for any fractional point in between.

export type Vec = [number, number, number];
export type Mat = number[]; // 3×3, row-major
export type Move = { axis: 0 | 1 | 2; layer: -1 | 1; dir: 1 | -1; label: string };
export type Cubie = { home: Vec; pos: Vec; ori: Mat };

const I: Mat = [1, 0, 0, 0, 1, 0, 0, 0, 1];

export function rot(axis: number, deg: number): Mat {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  if (axis === 0) return [1, 0, 0, 0, c, -s, 0, s, c];
  if (axis === 1) return [c, 0, s, 0, 1, 0, -s, 0, c];
  return [c, -s, 0, s, c, 0, 0, 0, 1];
}

export function mul(a: Mat, b: Mat): Mat {
  const o = new Array(9).fill(0);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 3; k++) o[i * 3 + j] += a[i * 3 + k] * b[k * 3 + j];
  return o;
}

export const apply = (m: Mat, v: Vec): Vec => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];

const round = <T extends number[]>(a: T) => a.map((n) => Math.round(n)) as T;

// Face letter → which slice turns. (Direction only has to be consistent:
// the solution is always the exact inverse of the scramble.)
const FACES: Record<string, { axis: 0 | 1 | 2; layer: -1 | 1 }> = {
  R: { axis: 0, layer: 1 },
  L: { axis: 0, layer: -1 },
  D: { axis: 1, layer: 1 },
  U: { axis: 1, layer: -1 },
  F: { axis: 2, layer: 1 },
  B: { axis: 2, layer: -1 },
};

export function parse(notation: string): Move[] {
  return notation
    .trim()
    .split(/\s+/)
    .map((t) => {
      const f = FACES[t[0]];
      const sign = f.layer; // keeps R and L' turning the same way visually
      return { ...f, dir: (t.endsWith("'") ? -sign : sign) as 1 | -1, label: t };
    });
}

export const inverse = (moves: Move[]): Move[] =>
  [...moves].reverse().map((m) => ({
    ...m,
    dir: (m.dir * -1) as 1 | -1,
    label: m.label.endsWith("'") ? m.label.slice(0, -1) : `${m.label}'`,
  }));

export function solvedCube(): Cubie[] {
  const out: Cubie[] = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++)
        if (x || y || z) out.push({ home: [x, y, z], pos: [x, y, z], ori: I });
  return out;
}

export function turn(cube: Cubie[], m: Move): Cubie[] {
  const R = round(rot(m.axis, m.dir * 90));
  return cube.map((c) =>
    c.pos[m.axis] === m.layer ? { ...c, pos: round(apply(R, c.pos)), ori: round(mul(R, c.ori)) } : c,
  );
}

/** states[k] = the cube after k solution turns (k = 0 is fully scrambled). */
export function solveStates(scramble: Move[]) {
  const solution = inverse(scramble);
  let cube = scramble.reduce(turn, solvedCube());
  const states = [cube];
  for (const m of solution) states.push((cube = turn(cube, m)));
  return { solution, states };
}

// Each turn eases in and settles, so the cube "clicks" like a real one.
const ease = (t: number) => t * t * (3 - 2 * t);

/** CSS transforms for every cubie at solve progress t ∈ [0, 1]. */
export function transformsAt(
  t: number,
  solution: Move[],
  states: Cubie[][],
  unit: number,
): string[] {
  const n = solution.length;
  const x = Math.min(Math.max(t, 0), 1) * n;
  const k = Math.min(Math.floor(x), n);
  const frac = k < n ? ease(x - k) : 0;
  const m = solution[k];
  const P = frac > 0 && m ? rot(m.axis, m.dir * 90 * frac) : null;

  return states[k].map((c) => {
    let M = c.ori;
    let p = c.pos;
    if (P && c.pos[m.axis] === m.layer) {
      M = mul(P, M);
      p = apply(P, p);
    }
    const f = (v: number) => +v.toFixed(4);
    // matrix3d is column-major.
    return `matrix3d(${f(M[0])},${f(M[3])},${f(M[6])},0,${f(M[1])},${f(M[4])},${f(M[7])},0,${f(M[2])},${f(M[5])},${f(M[8])},0,${f(p[0] * unit)},${f(p[1] * unit)},${f(p[2] * unit)},1)`;
  });
}
