'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6600;
const LIKE = 800;
const RELOAD = 1800; // the reload reads from server 3, which is behind
const AGREE = 3200; // every server has the new count
const RESET = 6000;
const COPY_AT = [1000, 2600, 3200]; // when each server gets the like (the last one lags about 2 s)
const BASE = 24;

const Heart = ({ on }: { on: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
    <path
      d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"
      fill={on ? 'var(--bad)' : 'none'}
      stroke={on ? 'var(--bad)' : 'currentColor'}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

function Demo({ eventual }: { eventual: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const at = (ms: number) => live && t >= ms;

  const copies = COPY_AT.map((ms) => BASE + (at(ms) ? 1 : 0));
  const reading = at(RELOAD) && t < AGREE; // the app reads server 3
  // Before: after a reload the screen shows what server 3 says. After: the app keeps the user's own like.
  const shown = !eventual && at(RELOAD) ? copies[2] : BASE + (at(LIKE) ? 1 : 0);
  const liked = shown > BASE;

  let msg = '';
  let tone = s.muted;
  if (at(AGREE)) [msg, tone] = ['All servers agree', eventual ? s.good : s.muted];
  else if (reading) [msg, tone] = eventual ? ['Your like stays', s.good] : ['Like looks lost', s.bad];

  return (
    <div className={s.root}>
      <div className={s.view}>
        <div className={s.like}>
          <span className={liked ? s.liked : ''}><Heart on={liked} /></span>
          <span className={s.count}>{shown}</span>
        </div>
        <button type="button" tabIndex={-1} className={`${s.reload} ${live && t >= RELOAD && t < RELOAD + 150 ? s.press : ''}`}>Reload</button>
      </div>

      <div className={s.servers}>
        {copies.map((count, i) => (
          <div key={i} className={`${s.server} ${i === 2 && reading ? s.read : ''}`}>
            <span className={s.sname}>Server {i + 1}</span>
            <span className={`${s.num} ${count > BASE ? s.good : s.muted}`}>{count}</span>
          </div>
        ))}
      </div>

      <div className={`${s.msg} ${tone}`}>{msg}</div>
    </div>
  );
}

export const Before = () => <Demo eventual={false} />;
export const After = () => <Demo eventual />;
