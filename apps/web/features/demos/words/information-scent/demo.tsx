'use client';

import { useEffect, useState } from 'react';
import s from './demo.module.css';

// [start ms, row index under the cursor (-1 = resting), clicked]
type Step = [number, number, boolean?];
const LOOP = 6000;
const CORRECT = 2;

// Before: the cursor guesses. After: it goes straight to the right row.
const guessing: Step[] = [[0, -1], [600, 0], [1300, 1], [2000, 3], [2700, 4], [3400, 1], [4100, 2], [4700, 2, true]];
const direct: Step[] = [[0, -1], [800, 2], [1500, 2, true]];

const vague = [['Stuff'], ['More'], ['Manage'], ['Other'], ['Tools']];
const specific = [
  ['Projects', '4 active'], ['Team members', '12 people'], ['Invoices', '3 unpaid'],
  ['Reports', 'Weekly summary'], ['Settings', 'Profile, alerts'],
];

function Menu({ items, steps }: { items: string[][]; steps: Step[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    let ids: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      ids = steps.map((st, k) => setTimeout(() => setI(k), st[0]));
      ids.push(setTimeout(run, LOOP));
    };
    run();
    return () => ids.forEach(clearTimeout);
  }, [steps]);

  const [, row, clicked] = steps[i];
  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.goal}><span className={s.dot} />I want to pay my bill</div>
        <div className={s.list}>
          {items.map(([label, hint], r) => (
            <div key={label} className={`${s.row} ${r === row ? s.hover : ''} ${clicked && r === CORRECT ? s.hit : ''}`}>
              <span className={s.icon} />
              <span className={s.text}>
                <b>{label}</b>
                {hint && <small>{hint}</small>}
              </span>
              <span className={s.chev}>›</span>
            </div>
          ))}
          <svg className={s.cursor} style={{ transform: `translate(0, ${row < 0 ? -26 : row * 30 + 16}px)` }} width="12" height="14" viewBox="0 0 12 14" aria-hidden>
            <path d="M1 1v11l3-3 2.2 4.5 1.8-.9L5.8 8H10z" fill="var(--ink)" stroke="var(--bg)" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Menu items={vague} steps={guessing} />;
export const After = () => <Menu items={specific} steps={direct} />;
