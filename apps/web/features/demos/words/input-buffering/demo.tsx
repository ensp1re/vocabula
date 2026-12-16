'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const SHOW = 300;
const LAND = 1700;
const PRESS = LAND - 80; // the player presses jump 80 ms before landing
const JUMP = 700;
const GONE = 4400; // the square fades out, then goes back to the top
const RESET = 4600;
const X = 117;
const SIZE = 22;
const TOP = 56;
const GROUND = 140;

function bottomY(t: number, buffered: boolean) {
  if (t < SHOW || t >= RESET) return TOP;
  if (t < LAND) {
    const p = (t - SHOW) / (LAND - SHOW);
    return TOP + (GROUND - TOP) * p * p;
  }
  if (buffered && t < LAND + JUMP) {
    const q = (t - LAND) / JUMP;
    return GROUND - 4 * 50 * q * (1 - q);
  }
  return GROUND;
}

function Demo({ buffered }: { buffered: boolean }) {
  const { t } = useLoop(LOOP);
  const landed = t >= LAND && t < GONE;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <line x1="-300" x2="600" y1={GROUND} y2={GROUND} stroke="var(--muted)" strokeWidth="1.5" />
          <g className={s.mv} style={{ transform: `translate(${X}px, ${bottomY(t, buffered)}px)` }}>
            <rect className={s.sq} x="0" y={-SIZE} width={SIZE} height={SIZE} rx="3" fill="var(--accent)" opacity={t >= SHOW && t < GONE ? 1 : 0} />
          </g>
        </svg>
        <div className={s.hud}>
          <span className={`${s.key} ${t >= PRESS && t < PRESS + 200 ? s.keyOn : ''}`}>Jump</span>
          <span>Pressed 80 ms early</span>
        </div>
      </div>
      <div className={`${s.caption} ${buffered ? s.good : s.bad}`} data-on={landed}>
        {buffered ? 'Jump on landing' : 'Jump lost'}
      </div>
    </div>
  );
}

export const Before = () => <Demo buffered={false} />;
export const After = () => <Demo buffered />;
