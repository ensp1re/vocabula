'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const SWEEP = 5400; // the time bar fills in this many ms
const RESET = 6600;
const UP = 90; // the server is back when the bar passes this point (percent)
// Retry points in percent of the bar: waits of 1, 2, 4, 8 s, then a small random shift (jitter) per client.
const BASE = [5.5, 16.5, 38.5, 82.5];
const JITTER = [
  [0, 0.5, -2, -3],
  [1, -1, 3, 4],
  [-0.5, 1.5, -4, 2],
  [0.5, -1.5, 1, -5],
];
// Server load in percent, as the retries thin out.
const LOAD = (p: number) => (p < 14 ? 100 : p < 34 ? 70 : p < 60 ? 40 : p < UP ? 15 : 4);

function Demo({ backoff }: { backoff: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const p = Math.min(t / SWEEP, 1) * 100; // the bar position in percent
  const up = backoff && live && p >= UP;
  const load = backoff ? LOAD(p) : 100;
  const done = live && p >= UP;

  return (
    <div className={s.root}>
      <div className={s.server}>
        <span className={s.name}>Server</span>
        <span className={`${s.state} ${up ? s.good : s.bad}`}>{up ? 'Up' : 'Down'}</span>
        <div className={s.track}>
          <div className={`${s.fill} ${up ? s.fillGood : ''}`} style={{ width: `${load}%` }} />
        </div>
        <span className={s.load}>Load</span>
      </div>

      <div className={s.clients}>
        <div className={s.cap}>{backoff ? 'Wait 1, 2, 4, 8 s, plus jitter' : 'Retry every 100 ms'}</div>
        {JITTER.map((jit, lane) => (
          <div key={lane} className={s.lane}>
            {backoff ? (
              BASE.map((base, i) => {
                const x = base + jit[i];
                return <i key={i} className={`${s.dot} ${i === 3 ? s.ok : ''} ${p >= x ? s.on : ''}`} style={{ left: `${x}%` }} />;
              })
            ) : (
              <i className={s.ticks} style={{ width: `${p}%` }} />
            )}
          </div>
        ))}
      </div>

      <div className={`${s.result} ${done ? s.in : ''} ${backoff ? s.good : s.bad}`}>
        {backoff ? 'Server recovers' : 'Server stays down'}
      </div>
    </div>
  );
}

export const Before = () => <Demo backoff={false} />;
export const After = () => <Demo backoff />;
