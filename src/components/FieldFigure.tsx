import Image from "next/image";
import type { Study } from "@/data/site";

type Fig = NonNullable<Study["figure"]>;

/**
 * A screenshot (or, until there is one, an ink sketch of the system)
 * taped into the notebook like a field photo.
 */
export function FieldFigure({ figure, id, tilt = -0.6 }: { figure: Fig; id: string; tilt?: number }) {
  return (
    <figure className="field-photo" style={{ rotate: `${tilt}deg` }}>
      <span className="tape" aria-hidden />
      <div className="overflow-hidden border border-rule bg-paper">
        {figure.image ? (
          <Image
            src={figure.image.src}
            width={figure.image.width}
            height={figure.image.height}
            alt={figure.alt}
            sizes="(min-width: 1024px) 720px, 92vw"
            className="h-auto w-full"
          />
        ) : (
          <>
            <Sketch steps={figure.sketch} label={figure.alt} uid={`${id}h`} className="hidden sm:block" />
            <SketchVertical steps={figure.sketch} label={figure.alt} uid={`${id}v`} className="sm:hidden" />
          </>
        )}
      </div>
      <figcaption className="meta mt-3">{figure.caption}</figcaption>
    </figure>
  );
}

/** Boxes and arrows, drawn in the same ink as the planet. */
type SketchProps = { steps: string[]; label: string; uid: string; className?: string };

const MONO = "var(--font-jakarta), sans-serif";
/** Hand-noted annotation: Jakarta italic in teal. */
const NOTE = { fontFamily: "var(--font-jakarta), sans-serif", fontStyle: "italic", fontWeight: 400 } as const;

function Defs({ uid }: { uid: string }) {
  return (
    <defs>
      <pattern id={`grid-${uid}`} width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M18 0H0V18" fill="none" stroke="#b91c1c" strokeOpacity="0.08" />
      </pattern>
      <marker id={`arrow-${uid}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0 8 4 0 8" fill="none" stroke="#b91c1c" strokeWidth="1.2" />
      </marker>
    </defs>
  );
}

function Sketch({ steps, label, uid, className }: SketchProps) {
  const n = steps.length;
  const W = 720;
  const H = 210;
  const gap = 34;
  const bw = (W - 48 - gap * (n - 1)) / n;
  const y = 78;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={`h-auto w-full ${className ?? ""}`}>
      <Defs uid={uid} />
      <rect width={W} height={H} fill={`url(#grid-${uid})`} />
      {steps.map((s, i) => {
        const x = 24 + i * (bw + gap);
        return (
          <g key={s}>
            <rect x={x} y={y} width={bw} height={54} rx="3" fill="#fffae3" stroke="#111111" strokeOpacity="0.75" />
            <text x={x + bw / 2} y={y + 32} textAnchor="middle" fontFamily={MONO} fontSize={n > 4 ? 11.5 : 13} fill="#111111">
              {s}
            </text>
            <text x={x + 8} y={y - 10} fontFamily={MONO} fontSize="10" fill="#4a4536">
              {String(i + 1).padStart(2, "0")}
            </text>
            {i < n - 1 && (
              <line x1={x + bw + 4} y1={y + 27} x2={x + bw + gap - 4} y2={y + 27} stroke="#b91c1c" strokeWidth="1.2" markerEnd={`url(#arrow-${uid})`} />
            )}
          </g>
        );
      })}
      <text x={W - 24} y={H - 18} textAnchor="end" {...NOTE} fontSize="15" fill="#b91c1c">
        sketch — screenshot to follow
      </text>
    </svg>
  );
}

/** Phones: the same sketch, stacked top to bottom so the labels stay readable. */
function SketchVertical({ steps, label, uid, className }: SketchProps) {
  const W = 320;
  const bh = 40;
  const gap = 26;
  const top = 22;
  const H = top + steps.length * bh + (steps.length - 1) * gap + 48;
  const x = 60;
  const bw = W - x - 40;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={`h-auto w-full ${className ?? ""}`}>
      <Defs uid={uid} />
      <rect width={W} height={H} fill={`url(#grid-${uid})`} />
      {steps.map((s, i) => {
        const y = top + i * (bh + gap);
        return (
          <g key={s}>
            <text x={x - 14} y={y + 25} textAnchor="end" fontFamily={MONO} fontSize="11" fill="#4a4536">
              {String(i + 1).padStart(2, "0")}
            </text>
            <rect x={x} y={y} width={bw} height={bh} rx="3" fill="#fffae3" stroke="#111111" strokeOpacity="0.75" />
            <text x={x + bw / 2} y={y + 25} textAnchor="middle" fontFamily={MONO} fontSize="13" fill="#111111">
              {s}
            </text>
            {i < steps.length - 1 && (
              <line x1={x + bw / 2} y1={y + bh + 3} x2={x + bw / 2} y2={y + bh + gap - 3} stroke="#b91c1c" strokeWidth="1.2" markerEnd={`url(#arrow-${uid})`} />
            )}
          </g>
        );
      })}
      <text x={W - 20} y={H - 16} textAnchor="end" {...NOTE} fontSize="14" fill="#b91c1c">
        sketch — screenshot to follow
      </text>
    </svg>
  );
}
