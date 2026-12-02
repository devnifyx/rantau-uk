import { useId } from 'react';

interface StrandDef {
  key: string;
  d: string;
  opacity: number;
  width: number;
  tone: string;
}

const VIEWBOX_W = 1440;
const VIEWBOX_H = 220;
const CENTER_Y = VIEWBOX_H / 2;
const STEP = 36;

/**
 * Evaluate two organically intertwined multi-strand gold ribbons and their analytical slopes.
 * Gentle counter-frequency modulation creates curved S-bends and crossings across the gaps.
 */
function evalRibbonCurve(
  x: number,
  bundle: 0 | 1,
  strandIdx: number,
  totalStrands: number,
): { y: number; dy: number } {
  const halfSpan = (totalStrands - 1) / 2;
  const offset = strandIdx - halfSpan;

  if (bundle === 0) {
    const k1 = Math.PI / 182;
    const p1 = -1.08 + offset * 0.075;
    const k2 = Math.PI / 364;
    const p2 = 0.42 + offset * 0.035;

    const a1 = 68 + offset * 1.15;
    const a2 = 13;
    const shift = offset * 4.15;

    const y =
      CENTER_Y +
      a1 * Math.sin(k1 * x + p1) +
      a2 * Math.cos(k2 * x + p2) +
      shift;
    const dy =
      a1 * k1 * Math.cos(k1 * x + p1) -
      a2 * k2 * Math.sin(k2 * x + p2);

    return { y, dy };
  }

  const k1 = Math.PI / 194;
  const p1 = -0.82 - offset * 0.07;
  const k2 = Math.PI / 318;
  const p2 = 0.18 + offset * 0.03;

  const a1 = -66 - offset * 1.1;
  const a2 = -12;
  const shift = offset * 4.05;

  const y =
    CENTER_Y +
    a1 * Math.sin(k1 * x + p1) +
    a2 * Math.sin(k2 * x + p2) +
    shift;
  const dy =
    a1 * k1 * Math.cos(k1 * x + p1) +
    a2 * k2 * Math.cos(k2 * x + p2);

  return { y, dy };
}

/**
 * Build an analytical cubic-Hermite Bezier SVG path string across the full viewBox width.
 */
function buildSmoothRibbonPath(
  bundle: 0 | 1,
  strandIdx: number,
  totalStrands: number,
): string {
  const points: Array<{ x: number; y: number; dy: number }> = [];
  for (let x = -STEP; x <= VIEWBOX_W + STEP; x += STEP) {
    const { y, dy } = evalRibbonCurve(x, bundle, strandIdx, totalStrands);
    points.push({ x, y, dy });
  }

  const hThird = STEP / 3;
  const segments: string[] = [`M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`];

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const c1x = p0.x + hThird;
    const c1y = p0.y + hThird * p0.dy;
    const c2x = p1.x - hThird;
    const c2y = p1.y - hThird * p1.dy;
    segments.push(
      `C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    );
  }

  return segments.join(' ');
}

const STRAND_TONES = ['#c28b2c', '#d59e35', '#dfb75e', '#d6a139', '#c89232', '#ba8327'];
const STRAND_OPACITIES = [0.38, 0.58, 0.74, 0.66, 0.52, 0.34];
const STRAND_WIDTHS = [0.95, 1.1, 1.25, 1.15, 1.0, 0.9];

const RIBBON_STRANDS: StrandDef[] = ([0, 1] as const).flatMap((bundle) =>
  STRAND_TONES.map((tone, idx) => ({
    key: `bundle-${bundle}-${idx}`,
    d: buildSmoothRibbonPath(bundle, idx, STRAND_TONES.length),
    opacity: STRAND_OPACITIES[idx],
    width: STRAND_WIDTHS[idx],
    tone,
  })),
);

/**
 * Decorative intertwined multi-strand gold ribbon flowing behind the Community pillar cards.
 */
export function WeaveRibbon() {
  const maskId = useId();

  return (
    <div className="showcase__weave-wrap" aria-hidden="true">
      <svg
        className="showcase__weave"
        data-reveal="weave"
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id={`${maskId}-fade`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" stopOpacity="0.45" />
            <stop offset="8%" stopColor="white" stopOpacity="1" />
            <stop offset="92%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0.45" />
          </linearGradient>
          <mask id={maskId}>
            <rect width={VIEWBOX_W} height={VIEWBOX_H} fill={`url(#${maskId}-fade)`} />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          {RIBBON_STRANDS.map((strand) => (
            <path
              key={strand.key}
              d={strand.d}
              stroke={strand.tone}
              strokeWidth={strand.width}
              strokeOpacity={strand.opacity}
              strokeLinecap="round"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
