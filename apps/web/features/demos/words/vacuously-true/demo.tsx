'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import s from './demo.module.css';

type Snap = [string, boolean][];
const LOOP = 6000;
// Tasks get checked and removed one by one until the list is empty.
const TIMES = [0, 700, 1200, 1700, 2200, 2700, 3300];
const snaps: Snap[] = [
  [['Buy milk', false], ['Send invoice', false], ['Call Sam', false]],
  [['Buy milk', true], ['Send invoice', false], ['Call Sam', false]],
  [['Send invoice', false], ['Call Sam', false]],
  [['Send invoice', true], ['Call Sam', false]],
  [['Call Sam', false]],
  [['Call Sam', true]],
  [],
];
const colors = ['var(--accent)', 'var(--good)', 'var(--bad)'];

function Todo({ guardEmpty }: { guardEmpty: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    let ids: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      ids = TIMES.map((t, k) => setTimeout(() => setI(k), t));
      ids.push(setTimeout(run, LOOP));
    };
    run();
    return () => ids.forEach(clearTimeout);
  }, []);

  const tasks = snaps[i];
  const done = tasks.filter(([, d]) => d).length;
  const empty = guardEmpty && tasks.length === 0;
  // [].every(...) is true, so Before also celebrates the empty list.
  const allDone = !empty && tasks.every(([, d]) => d);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>Today <span>{tasks.length} tasks</span></div>
        <div className={s.list}>
          {tasks.map(([name, d]) => (
            <div key={name} className={s.task}>
              <span className={d ? `${s.box} ${s.on}` : s.box}>{d ? '✓' : ''}</span>
              <span className={d ? s.struck : undefined}>{name}</span>
            </div>
          ))}
        </div>
        <div className={allDone ? `${s.banner} ${s.good}` : s.banner}>
          {allDone ? 'All tasks done! 🎉' : empty ? (
            <>
              <span>No tasks yet</span>
              <span className={s.add}>+ Add a task</span>
            </>
          ) : `${done} of ${tasks.length} done`}
        </div>
        <code className={s.code}>
          {guardEmpty ? `length > 0 && every(done) → ${allDone}` : `every(done) → ${allDone}`}
        </code>
      </div>
      {allDone && (
        <div key={i} className={s.confetti} aria-hidden>
          {Array.from({ length: 14 }, (_, k) => (
            <span key={k} style={{ '--x': `${k * 7 + 3}%`, '--d': `${(k % 5) * 0.08}s`, background: colors[k % 3] } as CSSProperties} />
          ))}
        </div>
      )}
    </div>
  );
}

export const Before = () => <Todo guardEmpty={false} />;
export const After = () => <Todo guardEmpty />;
