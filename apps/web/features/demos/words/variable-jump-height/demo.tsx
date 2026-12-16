'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const SIZE = 22;
const FULL = { height: 60, length: 700 };
const HOP = { height: 20, length: 300 };
const MAX_HOLD = 600;
const SHOW_BAR = 900; // the bar keeps the last press length for a moment
// Press start and length. The jump starts with the press.
const TAP = { at: 500, len: 100 };
const HOLD = { at: 2800, len: 600 };

function Demo({ variable }: { variable: boolean }) {
  const { t } = useLoop(LOOP);
  const press = (p: { at: number; len: number }) =>
    t >= p.at && t < p.at + p.len + SHOW_BAR ? Math.min(t - p.at, p.len) : 0;
  const bar = Math.max(press(TAP), press(HOLD)) / MAX_HOLD;

  const jump = (p: { at: number }, j: { height: number; length: number }) => {
    const q = (t - p.at) / j.length;
    return q >= 0 && q < 1 ? 4 * j.height * q * (1 - q) : 0;
  };
  const lift = jump(TAP, variable ? HOP : FULL) + jump(HOLD, FULL);

  const tapping = t >= TAP.at && t < HOLD.at - 100;
  const caption = tapping
    ? variable ? 'Tap: small hop' : 'Tap: full jump'
    : variable ? 'Hold: full jump' : 'Hold: same jump';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <line x1="-300" x2="600" y1="140" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
          <g className={s.mv} style={{ transform: `translate(117px, ${140 - lift}px)` }}>
            <rect x="0" y={-SIZE} width={SIZE} height={SIZE} rx="3" fill="var(--accent)" />
          </g>
        </svg>
        <div className={s.hud}>
          <span>Button</span>
          <div className={s.track}>
            <div className={s.fill} style={{ width: `${bar * 100}%` }} />
          </div>
        </div>
      </div>
      <div className={`${s.caption} ${variable ? s.good : s.bad}`} data-on={t >= TAP.at && t < 4600}>
        {caption}
      </div>
    </div>
  );
}

export const Before = () => <Demo variable={false} />;
export const After = () => <Demo variable />;
