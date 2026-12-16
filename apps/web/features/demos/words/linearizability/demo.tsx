'use client';
import { useEffect, useState } from 'react';
import s from './demo.module.css';

const LOOP = 6000;
// Operation windows on the timeline, in ms.
const WRITE = [1000, 2200] as const;
const READ = [3400, 4000] as const;
const pct = (ms: number) => `${(ms / LOOP) * 100}%`;
const span = ([a, b]: readonly [number, number]) => ({ left: pct(a), width: pct(b - a) });

function useLoop() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT(Date.now() % LOOP), 50);
    return () => clearInterval(id);
  }, []);
  return t;
}

function Scene({ linear }: { linear: boolean }) {
  const t = useLoop();
  const saved = t >= WRITE[1];
  const readDone = t >= READ[1];
  const aTitle = t >= WRITE[0] ? 'Final' : 'Draft';
  const aStatus = saved ? 'Saved ✓' : t >= WRITE[0] ? 'Saving…' : 'Editing';
  const bTitle = t < READ[0] ? '' : t < READ[1] ? '…' : linear ? 'Final' : 'Draft';
  const bStatus = t < READ[0] ? 'Not opened' : t < READ[1] ? 'Loading…' : linear ? 'Up to date ✓' : 'Stale ✗';
  const bTone = readDone ? (linear ? s.good : s.bad) : '';

  return (
    <div className={s.root}>
      <div className={s.users}>
        <div className={`${s.card} ${saved ? s.good : ''}`}>
          <div className={s.who}>User A</div>
          <div className={s.title}>{aTitle}</div>
          <div className={s.status}>{aStatus}</div>
        </div>
        <div className={`${s.card} ${bTone}`}>
          <div className={s.who}>User B</div>
          <div className={s.title}>{bTitle || '—'}</div>
          <div className={s.status}>{bStatus}</div>
        </div>
      </div>

      <div className={s.timeline}>
        <div className={s.lane}>
          <span className={s.laneName}>A saves</span>
          <div className={s.track}>
            <i className={s.bar} style={span(WRITE)} />
            {saved && <b className={s.tick} style={{ left: pct(WRITE[1]) }}>✓</b>}
          </div>
        </div>
        <div className={s.lane}>
          <span className={s.laneName}>B reads</span>
          <div className={s.track}>
            <i className={`${s.bar} ${readDone ? bTone : ''}`} style={span(READ)} />
          </div>
        </div>
        <i className={s.head} style={{ left: `calc(52px + (100% - 52px) * ${t / LOOP})` }} />
      </div>

      <div className={`${s.note} ${bTone}`}>
        {readDone
          ? linear
            ? 'B reads after “Saved ✓” and sees Final.'
            : 'B reads after “Saved ✓” but sees Draft.'
          : 'B reads after A’s save is confirmed.'}
      </div>
    </div>
  );
}

export const Before = () => <Scene linear={false} />;
export const After = () => <Scene linear />;
