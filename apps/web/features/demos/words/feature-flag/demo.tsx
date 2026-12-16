'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const BUG = 800; // errors start to climb
const CLICK = 2600;
const FLIP = CLICK + 100;
const DROP = 800; // errors fall back to 0 in this time
const MAX = 520;
const RATE = MAX / (LOOP - BUG); // errors per minute added each ms
const W = 130;
const H = 40;
const STEP = 100;

function errorsAt(ms: number, flag: boolean) {
  if (ms < BUG) return 0;
  if (!flag || ms < FLIP) return (ms - BUG) * RATE;
  return Math.max(0, (FLIP - BUG) * RATE * (1 - (ms - FLIP) / DROP));
}

function Demo({ flag }: { flag: boolean }) {
  const { t } = useLoop(LOOP);
  const err = Math.round(errorsAt(t, flag));
  const pressed = t >= CLICK && t < CLICK + 150;
  const off = flag && t >= FLIP;
  const stable = flag && t >= FLIP + DROP;
  const healthy = t < BUG || stable;

  const times = Array.from({ length: Math.floor(t / STEP) + 1 }, (_, i) => i * STEP);
  if (times[times.length - 1] !== t) times.push(t);
  const points = times
    .map((ms) => `${((W * ms) / LOOP).toFixed(1)},${(H - 2 - (errorsAt(ms, flag) / MAX) * (H - 4)).toFixed(1)}`)
    .join(' ');

  const cursor = (
    <svg className={s.cursor} data-in={t >= 1600 && t < 5600} data-press={pressed} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
      <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
    </svg>
  );

  return (
    <div className={s.root}>
      <div className={s.head}>
        <span className={s.title}>New checkout</span>
        <span className={`${s.pill} ${healthy ? s.good : s.bad}`}>
          {stable ? 'Stable' : t < BUG ? 'Healthy' : 'Errors rising'}
        </span>
      </div>

      <div className={s.card}>
        <div className={s.label}>Errors per minute</div>
        <div className={s.row}>
          <span className={`${s.num} ${err > 0 ? s.bad : ''}`}>{err}</span>
          <svg className={s.chart} width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
            <line x1="0" y1={H - 1} x2={W} y2={H - 1} stroke="var(--line)" />
            <polyline points={points} fill="none" stroke="var(--bad)" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className={s.ctl}>
        {flag ? (
          <div className={s.flagRow}>
            <code className={s.mono}>new_checkout</code>
            <div className={s.right}>
              <span className={`${s.state} ${s.mono}`}>{off ? 'OFF' : 'ON'}</span>
              <div className={s.target}>
                <button type="button" tabIndex={-1} role="switch" aria-checked={!off} aria-label="new_checkout" className={`${s.sw} ${pressed ? s.press : ''}`} />
                {cursor}
              </div>
            </div>
          </div>
        ) : (
          <div className={s.target}>
            <button type="button" tabIndex={-1} className={`${s.revert} ${pressed ? s.press : ''}`}>Revert and release</button>
            {cursor}
          </div>
        )}
        <div className={s.note}>
          {flag ? (
            <span className={`${s.msg} ${s.good}`} data-in={off}>Old checkout for all users</span>
          ) : (
            <>
              <span className={s.msg} data-in={t >= CLICK}>Release in progress, 18 min</span>
              <span className={s.bar} data-in={t >= CLICK}>
                <span className={s.fill} style={{ width: `${Math.max(0, ((t - CLICK) / (LOOP - CLICK)) * 14)}%` }} />
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo flag={false} />;
export const After = () => <Demo flag />;
