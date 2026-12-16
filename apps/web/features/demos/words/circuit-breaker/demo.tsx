'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 8000;
const WAIT = 2400; // the 10 s timeout, in slow motion
const ROWS = 6;
const startAt = (i: number) => (i < 5 ? 300 + 400 * i : 4700);
const OPEN_AT = startAt(4) + WAIT; // the 5th failure
const HALF_AT = 7200;

function Demo({ breaker }: { breaker: boolean }) {
  const { t } = useLoop(LOOP);
  const fails = Array.from({ length: 5 }, (_, i) => t >= startAt(i) + WAIT).filter(Boolean).length;
  const open = breaker && t >= OPEN_AT;
  const state = !breaker ? 'No breaker' : t >= HALF_AT ? 'Half open' : open ? 'Open' : 'Closed';
  const stateClass = !breaker ? '' : t >= HALF_AT ? s.accent : open ? s.bad : s.good;
  const note = !breaker
    ? 'Every request waits 10 s'
    : t >= HALF_AT
      ? 'Test request sent'
      : open
        ? 'Fails fast, test in 30 s'
        : `Failures ${fails} of 5`;

  return (
    <div className={s.root}>
      <div className={s.read}>
        Payment provider is down
        <span className={`${s.tag} ${stateClass}`}>{state}</span>
      </div>
      <div className={`${s.card} ${s.rows}`}>
        {Array.from({ length: ROWS }, (_, i) => {
          const at = startAt(i);
          const fast = open && i === 5;
          const p = fast ? 0.04 : Math.min(1, Math.max(0, (t - at) / WAIT));
          const done = fast ? t >= at : p >= 1;
          return (
            <div key={i} className={s.row} style={{ opacity: t >= at ? 1 : 0.25 }}>
              <span className={s.name}>Request {i + 1}</span>
              <span className={s.track}>
                <span className={`${s.fill} ${fast ? s.fastFill : ''}`} style={{ width: `${p * 100}%` }} />
              </span>
              <span className={`${s.result} ${done ? (fast ? s.good : s.bad) : ''}`}>
                {t < at ? '' : done ? (fast ? 'Try later' : 'Timeout') : `${Math.round(p * 10)} s`}
              </span>
            </div>
          );
        })}
      </div>
      <div className={s.read}>
        <span>{note}</span>
        <span className={`${s.tag} ${breaker ? s.good : s.bad} ${t >= 4700 ? '' : s.hide}`}>{breaker ? 'Clear error' : 'Pages hang'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo breaker={false} />;
export const After = () => <Demo breaker />;
