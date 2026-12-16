'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4000;
const HIT = 1200;
const BURST = 400;
const SHAKE_END = 3400;
// One offset per 50 ms. It starts strong and fades to zero in 300 ms.
const OFFSETS = [[-8, 4], [7, -5], [-5, 3], [3, -2], [-2, 1], [1, 0]];

function Demo({ shake }: { shake: boolean }) {
  const { t } = useLoop(LOOP);
  const e = t - HIT;
  const [dx, dy] = shake && e >= 0 ? (OFFSETS[Math.floor(e / 50)] ?? [0, 0]) : [0, 0];
  const bursting = e >= 0 && e < BURST;
  const grow = bursting ? e / BURST : 0;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <g className={`${s.mv} ${s.shake}`} style={{ transform: `translate(${dx}px, ${dy}px)` }}>
            <line x1="-300" x2="600" y1="140" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
            <rect x="52" y="118" width="22" height="22" rx="3" fill="var(--accent)" />
            <rect x="164" y="114" width="26" height="26" rx="3" fill="var(--ink-2)" />
            <circle
              className={s.burst}
              cx="177"
              cy="127"
              r="32"
              fill="var(--mark)"
              stroke="var(--bad)"
              strokeWidth="2"
              style={{ transform: `scale(${0.3 + 0.7 * grow})`, opacity: bursting ? 1 - grow : 0 }}
            />
          </g>
        </svg>
      </div>
      <div className={`${s.caption} ${shake ? s.good : s.bad}`} data-on={t >= HIT && t < SHAKE_END}>
        {shake ? 'Strong hit' : 'Weak hit'}
      </div>
    </div>
  );
}

export const Before = () => <Demo shake={false} />;
export const After = () => <Demo shake />;
