'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const MEET = 1000;
const LANE = [10, 36]; // top of each lane in px
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function Demo({ jitter }: { jitter: boolean }) {
  const { t, n } = useLoop(LOOP);
  const meet = clamp(t / MEET);
  let a = { x: 6 + 38 * meet, lane: 1 };
  let b = { x: 94 - 38 * meet, lane: 1 };
  let note = 'Both step up';

  if (jitter) {
    // A waits 0.3 s and steps up. B sees the way is free and walks on.
    const walkA = t >= MEET ? 44 + 50 * clamp((t - 1600) / 2000) : 6 + 38 * meet;
    const walkB = t >= MEET ? 56 - 50 * clamp((t - 1800) / 2000) : 94 - 38 * meet;
    a = { x: walkA, lane: t >= 1300 ? 0 : 1 };
    b = { x: walkB, lane: 1 };
    note = 'Random waits: 0.3 s, 0.8 s';
  } else if (t >= MEET) {
    const lane = Math.floor((t - MEET) / 700) % 2 === 0 ? 0 : 1; // both always pick the same side
    a = { ...a, lane };
    b = { ...b, lane };
    note = lane === 0 ? 'Both step up' : 'Both step down';
  }
  const gone = t > 5300;
  const result = jitter ? t >= 3200 : t >= 2400;

  return (
    <div className={s.root}>
      <div className={`${s.card} ${s.corridor}`}>
        <span className={s.wall} />
        <span className={`${s.wall} ${s.bottom}`} />
        {[
          { id: 'A', p: a },
          { id: 'B', p: b },
        ].map(({ id, p }) => (
          <span
            key={`${id}${n}`}
            className={`${s.person} ${id === 'B' ? s.second : ''}`}
            style={{ left: `${p.x}%`, top: LANE[p.lane], opacity: gone ? 0 : 1 }}
          >
            {id}
          </span>
        ))}
      </div>
      <div className={s.read}>
        {note}
        <span className={`${s.tag} ${jitter ? s.good : s.bad} ${result ? '' : s.hide}`}>{jitter ? 'Passed' : 'Never pass'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo jitter={false} />;
export const After = () => <Demo jitter />;
