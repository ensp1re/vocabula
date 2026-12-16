'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4000;
const GO = 1000; // the player presses jump
const WIND = 120; // crouch before the jump (After only)
const JUMP = 700;
const HEIGHT = 55;
const SIZE = 22;

function Demo({ windUp }: { windUp: boolean }) {
  const { t } = useLoop(LOOP);
  const start = GO + (windUp ? WIND : 0);
  const crouch = windUp && t >= GO && t < start;
  const q = (t - start) / JUMP;
  const lift = q >= 0 && q < 1 ? 4 * HEIGHT * q * (1 - q) : 0;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <line x1="-300" x2="600" y1="140" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
          <g className={s.mv} style={{ transform: `translate(117px, ${140 - lift}px)` }}>
            <rect
              className={s.body}
              x="0"
              y={-SIZE}
              width={SIZE}
              height={SIZE}
              rx="3"
              fill="var(--accent)"
              style={{ transform: crouch ? 'scale(1.3, 0.6)' : 'scale(1, 1)' }}
            />
          </g>
        </svg>
      </div>
      <div className={`${s.caption} ${windUp ? s.good : s.bad}`} data-on={t >= GO && t < 3000}>
        {windUp ? '120 ms wind-up' : 'No wind-up'}
      </div>
    </div>
  );
}

export const Before = () => <Demo windUp={false} />;
export const After = () => <Demo windUp />;
