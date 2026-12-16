'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const RUNS = 50;
const FIRST = 500;
const STEP = 60;
const DONE = FIRST + RUNS * STEP; // 3500
const CLICK = 4300; // Before: someone clicks Re-run

// Fixed pattern, so the demo looks the same on every loop. About a third fail.
const failsAt = (i: number) => (i * 37 + 11) % 17 < 6;

function Demo({ stable }: { stable: boolean }) {
  const { t } = useLoop(LOOP);
  const ran = Math.max(0, Math.min(RUNS, Math.floor((t - FIRST) / STEP)));
  const passed = Array.from({ length: ran }, (_, i) => i).filter((i) => stable || !failsAt(i)).length;
  const pressed = !stable && t >= CLICK && t < CLICK + 200;
  const done = t >= DONE;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <code className={s.title}>{stable ? 'waitFor(heading)' : 'sleep(100 ms)'}</code>
          <span className={s.tag}>50 runs</span>
        </div>
        <div className={s.grid}>
          {Array.from({ length: RUNS }, (_, i) => {
            const state = i >= ran ? 'idle' : stable || !failsAt(i) ? 'pass' : 'fail';
            return <span key={i} className={s.cell} data-state={state} />;
          })}
        </div>
        <div className={s.foot}>
          <span className={`${s.count} ${done ? (stable ? s.good : s.bad) : s.muted}`}>
            {passed} of {ran} passed
          </span>
          <button type="button" tabIndex={-1} className={`${s.rerun} ${pressed ? s.press : ''}`} data-on={!stable && done}>
            Re-run
          </button>
        </div>
        <span className={`${s.verdict} ${stable ? s.good : s.bad}`} data-on={t >= DONE + 400}>
          {stable ? 'Same result every run' : 'Random result: people re-run it'}
        </span>
      </div>
    </div>
  );
}

export const Before = () => <Demo stable={false} />;
export const After = () => <Demo stable />;
