'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const FAIL = 1800;
const BACK = 4500;
const POINTS = '0,22 12,18 24,20 36,12 48,15 60,8 72,11 84,5 100,7';

const pad = (n: number) => String(n).padStart(2, '0');

function Demo({ graceful }: { graceful: boolean }) {
  const { t, n } = useLoop(LOOP);
  const ms = n * LOOP + t;
  const failed = t >= FAIL && t < BACK;
  const price = t >= 1000 ? '182.55' : '182.40';
  const sec = 10 * 3600 + 42 * 60 + Math.floor(ms / 1000);
  const clock = `${pad(Math.floor(sec / 3600))}:${pad(Math.floor(sec / 60) % 60)}:${pad(sec % 60)}`;

  if (failed && !graceful) {
    return (
      <div className={s.root}>
        <div className={`${s.card} ${s.error}`}>
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="10" fill="none" stroke="var(--bad)" strokeWidth="2" />
            <path d="M12 7v6M12 16.5v.5" stroke="var(--bad)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <b className={s.errTitle}>Something went wrong</b>
          <span className={s.errSub}>Could not load the dashboard.</span>
          <span className={s.retry}>Try again</span>
        </div>
      </div>
    );
  }

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.title}>My dashboard</span>
          <span className={`${s.pill} ${failed ? s.off : ''}`}>{failed ? 'Offline' : 'Live'}</span>
        </div>
        <div className={`${s.price} ${failed ? s.stale : ''}`}>
          <div>
            <div className={s.tick}>ACME Inc.</div>
            <div className={s.value}>${price}</div>
            <div className={s.note}>{failed ? 'Offline, updated 5 min ago' : '+1.2% today'}</div>
          </div>
          <svg className={s.spark} viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden>
            <polyline points={POINTS} fill="none" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className={s.row}>
          <div className={s.mini}>
            <span className={s.tick}>Local time</span>
            <span className={s.clock}>{clock}</span>
          </div>
          <div className={s.mini}>
            <span className={s.tick}>Next meeting</span>
            <span className={s.clock}>Standup 11:00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo graceful={false} />;
export const After = () => <Demo graceful />;
