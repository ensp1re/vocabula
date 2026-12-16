'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const LAG = 480; // 120 ms ping, slowed 4x
const SPEED = 0.03; // % of the lane per ms
const X0 = 8;
const MOVE_AT = 300;
const xAt = (t: number) => Math.min(92, X0 + SPEED * Math.max(0, t - MOVE_AT));
const SHOT = MOVE_AT + (50 - X0) / SPEED; // the target is under the crosshair
const ARRIVE = SHOT + LAG;
const SHOWN = 1500; // how long the server check stays on screen

function Demo({ rewind }: { rewind: boolean }) {
  const { t, n } = useLoop(LOOP);
  const checking = t >= ARRIVE && t < ARRIVE + SHOWN;
  const fired = t >= SHOT && t < SHOT + 300;
  const sent = t >= ARRIVE;

  return (
    <div className={s.root}>
      <div className={`${s.card} ${s.lanes}`}>
        <div className={s.lane}>
          <span className={s.label}>Your screen</span>
          <span className={s.label2}>Ping 120 ms</span>
          <span key={`c${n}`} className={s.target} style={{ left: `${xAt(t)}%` }} />
          <svg className={`${s.cross} ${fired ? s.fire : ''}`} width="22" height="22" viewBox="0 0 22 22" aria-hidden>
            <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M11 1v5M11 16v5M1 11h5M16 11h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className={`${s.lane} ${s.server}`}>
          <span className={s.label}>Server</span>
          <span className={`${s.shot} ${checking ? '' : s.hide}`} />
          {rewind && <span className={`${s.ghost} ${checking ? '' : s.hide}`} />}
          {rewind && (
            <svg className={`${s.back} ${checking ? '' : s.hide}`} width="40" height="10" viewBox="0 0 40 10" aria-hidden>
              <path d="M39 5H3M8 1L3 5l5 4" fill="none" stroke="var(--good)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          <span key={`s${n}`} className={s.target} style={{ left: `${xAt(t)}%` }} />
        </div>
      </div>
      <div className={s.read}>
        <span>{rewind ? 'Server rewinds 120 ms, then checks' : 'Server checks where the target is now'}</span>
        <span className={`${s.tag} ${rewind ? s.good : s.bad} ${sent ? '' : s.hide}`}>{rewind ? 'Hit' : 'Miss'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo rewind={false} />;
export const After = () => <Demo rewind />;
