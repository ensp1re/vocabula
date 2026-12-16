'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const STEP = 700;
const AGED = 4; // with aging, the low job reaches the front at this step
const SLOT = 44;
const WORKER_X = 3 * SLOT + 28;

/** Queue after `step` ticks. Each tick the worker takes the front job and a new high job arrives. */
function run(step: number, aging: boolean) {
  let queue = ['H0', 'H1', 'L'];
  let worker = '';
  let next = 2;
  for (let i = 1; i <= step; i++) {
    worker = queue.shift()!;
    const at = queue.indexOf('L');
    queue.splice(at < 0 ? queue.length : at, 0, `H${next++}`);
    if (aging && i === AGED) queue = ['L', ...queue.filter((id) => id !== 'L')];
  }
  return { queue, worker, next };
}

function Demo({ aging }: { aging: boolean }) {
  const { t } = useLoop(LOOP);
  const step = Math.floor(t / STEP);
  const { queue, worker, next } = run(step, aging);
  const ids = ['L', ...Array.from({ length: next + 1 }, (_, i) => `H${i}`)];
  const ran = aging && step > AGED;
  const waited = ran ? AGED + 1 : step;

  return (
    <div className={s.root}>
      <div className={s.read}>
        High jobs keep arriving
        <span>Aging {aging ? 'on' : 'off'}</span>
      </div>
      <div className={`${s.card} ${s.stage}`}>
        <div className={s.track}>
          <span className={s.labelQ}>Queue</span>
          <span className={s.labelW}>Worker</span>
          <span className={s.rail} />
          <svg className={s.arrow} width="20" height="12" viewBox="0 0 20 12" aria-hidden>
            <path d="M1 6h16M12 1.5L17.5 6 12 10.5" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={s.bay} />
          {ids.map((id) => {
            const slot = queue.indexOf(id);
            const working = id === worker;
            const low = id === 'L';
            const waiting = slot >= 0;
            const x = (waiting ? slot * SLOT : WORKER_X) + 2;
            const hidden = !waiting && !working;
            const arriving = id === `H${next}`;
            return (
              <span
                key={id}
                className={`${s.chip} ${low ? s.low : s.high} ${low && ran ? s.done : ''}`}
                style={{
                  transform: `translate(${arriving ? SLOT + 2 : x}px, ${arriving ? -8 : 0}px)`,
                  opacity: hidden || arriving ? 0 : 1,
                }}
              >
                {low ? 'low' : 'high'}
                {low && <span className={s.meter} style={{ width: aging ? `${Math.min(1, step / AGED) * 100}%` : '0%' }} />}
              </span>
            );
          })}
        </div>
      </div>
      <div className={s.read}>
        <span>Low job waited {waited} s</span>
        <span className={`${s.tag} ${aging ? s.good : s.bad} ${(aging ? ran : step >= 5) ? '' : s.hide}`}>{aging ? 'Ran' : 'Starved'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo aging={false} />;
export const After = () => <Demo aging />;
