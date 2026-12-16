'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4000;
const START = 400;
const LENGTH = 1000;
const GONE = 3300; // fade out, then reset
const RESET = 3500;
const X0 = 86;
const TRAVEL = 84;
const HEIGHT = 70;
const SIZE = 20;
const GAP = 60; // one dot every 60 ms
const DOTS = Array.from({ length: Math.floor(LENGTH / GAP) + 1 }, (_, k) => k * GAP);

// Height at time u (0 to 1 of the jump). Same top and same length on both sides.
// Plain: a parabola, so gravity is constant. Hang: flatter at the top, so gravity is lower there.
const lift = (u: number, hang: boolean) =>
  hang ? HEIGHT * (1 - Math.abs(2 * u - 1) ** 3) : 4 * HEIGHT * u * (1 - u);

const at = (ms: number, hang: boolean) => {
  const u = Math.min(Math.max(ms / LENGTH, 0), 1);
  return { x: X0 + TRAVEL * u, y: 140 - SIZE / 2 - lift(u, hang) };
};

function Demo({ hang }: { hang: boolean }) {
  const { t } = useLoop(LOOP);
  const now = at(t >= RESET ? 0 : t - START, hang);
  const shown = t >= START && t < GONE;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <line x1="-300" x2="600" y1="140" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
          {DOTS.map((ms) => {
            const p = at(ms, hang);
            return <circle key={ms} className={s.fade} cx={p.x} cy={p.y} r="2.2" fill="var(--muted)" opacity={shown && t >= START + ms ? 1 : 0} />;
          })}
          <g className={s.mv} style={{ transform: `translate(${now.x}px, ${now.y}px)` }}>
            <rect className={s.fade} x={-SIZE / 2} y={-SIZE / 2} width={SIZE} height={SIZE} rx="3" fill="var(--accent)" opacity={shown ? 1 : 0} />
          </g>
        </svg>
      </div>
      <div className={`${s.caption} ${hang ? s.good : s.bad}`} data-on={t >= START + 500 && t < GONE}>
        {hang ? 'Hangs at the top' : 'Turns fast at the top'}
      </div>
    </div>
  );
}

export const Before = () => <Demo hang={false} />;
export const After = () => <Demo hang />;
