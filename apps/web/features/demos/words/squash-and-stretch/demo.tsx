'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const PERIOD = 1500; // one bounce
const LOOP = PERIOD * 2;
const HEIGHT = 80;
const FLAT = 100; // ms around the impact when the ball is squashed
const MIN = 0.6; // height scale at impact

const stretch = (v: number) => 1 + 0.3 * v * v; // v: 0 at the top, 1 at the ground

function shape(t: number, soft: boolean) {
  const q = (t % PERIOD) / PERIOD;
  const lift = 4 * HEIGHT * q * (1 - q);
  if (!soft) return { lift, sx: 1, sy: 1 };
  const d = Math.min(q, 1 - q) * PERIOD; // ms from the nearest impact
  const sy = d < FLAT ? MIN + (stretch(1 - (2 * FLAT) / PERIOD) - MIN) * (d / FLAT) : stretch(Math.abs(1 - 2 * q));
  return { lift, sx: 1 / sy, sy }; // width follows height, so the area stays the same
}

function Demo({ soft }: { soft: boolean }) {
  const { t } = useLoop(LOOP);
  const { lift, sx, sy } = shape(t, soft);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <line x1="-300" x2="600" y1="140" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
          <g className={s.mv} style={{ transform: `translate(128px, ${140 - lift}px)` }}>
            <circle className={s.ball} cx="0" cy="-14" r="14" fill="var(--accent)" style={{ transform: `scale(${sx}, ${sy})` }} />
          </g>
        </svg>
      </div>
      <div className={`${s.caption} ${soft ? s.good : s.bad}`} data-on>
        {soft ? 'Squash and stretch, same area' : 'Rigid ball'}
      </div>
    </div>
  );
}

export const Before = () => <Demo soft={false} />;
export const After = () => <Demo soft />;
