'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
// The site fonts all have about the same x-height, so the word is drawn. Both sides share the
// baseline and the top of the tall letters (the same font size). Only the x-height changes.
const W = 240;
const BASE = 92;
const TALL = 68;
const SHORT_X = 38; // about 0.55 of the tall letters, like many book serifs
const BIG_X = 52; // about 0.75, like fonts made for screens

function Word({ xh }: { xh: number }) {
  const top = BASE - xh;
  const r = 15;
  return (
    <g className={s.glyphs}>
      {/* i */}
      <path d={`M30 ${BASE}V${top}`} />
      <circle className={s.dot} cx={30} cy={top - 11} r={4} />
      {/* n */}
      <path d={`M50 ${BASE}V${top}M50 ${top + r}a${r} ${r} 0 0 1 ${2 * r} 0V${BASE}`} />
      {/* b */}
      <path d={`M98 ${BASE}V${BASE - TALL}`} />
      <ellipse cx={114} cy={BASE - xh / 2} rx={16} ry={xh / 2} />
      {/* o */}
      <ellipse cx={160} cy={BASE - xh / 2} rx={16} ry={xh / 2} />
      {/* x */}
      <path d={`M190 ${top}L214 ${BASE}M214 ${top}L190 ${BASE}`} />
    </g>
  );
}

function Demo({ big }: { big: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5200;
  const xh = big ? BIG_X : SHORT_X;

  return (
    <div className={s.root}>
      <svg className={s.svg} viewBox={`0 0 ${W} 112`} role="img" aria-label="The word inbox">
        <rect className={s.band} data-show={show} x={0} y={BASE - xh} width={W} height={xh} />
        <line className={s.guide} x1={0} x2={W} y1={BASE - TALL} y2={BASE - TALL} />
        <line className={s.guide} x1={0} x2={W} y1={BASE} y2={BASE} />
        <Word xh={xh} />
      </svg>
      <div className={s.legend}>
        <span className={s.swatch} />
        x-height
      </div>
      <div className={`${s.readout} ${big ? s.good : s.bad}`}>{big ? 'Same size, looks bigger' : 'Same size, looks small'}</div>
    </div>
  );
}

export const Before = () => <Demo big={false} />;
export const After = () => <Demo big />;
