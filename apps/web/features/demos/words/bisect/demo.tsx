'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const COMMITS = 64;
const BAD = 37; // the first bad commit
const START = 500;
const LINEAR = 100; // Before: one commit every 100 ms
const SPAN = 700; // After: one step every 700 ms
const RESULT = 350; // a test shows its result this long after it starts

// After: test the middle commit, keep the half that holds the bug.
const STEPS: { mid: number; bad: boolean; lo: number; hi: number }[] = [];
for (let lo = 1, hi = COMMITS; lo < hi; ) {
  const mid = (lo + hi) >> 1;
  const bad = mid >= BAD;
  if (bad) hi = mid;
  else lo = mid + 1;
  STEPS.push({ mid, bad, lo, hi });
}

function Demo({ bisect }: { bisect: boolean }) {
  const { t } = useLoop(LOOP);
  const since = t - START;

  // Before: k is the commit being tested. After: n steps have a result.
  const k = Math.min(BAD, Math.max(0, Math.floor(since / LINEAR) + 1));
  const n = bisect ? STEPS.filter((_, i) => since >= i * SPAN + RESULT).length : 0;
  const testing = bisect ? STEPS.find((_, i) => since >= i * SPAN && since < i * SPAN + RESULT) : undefined;
  const found = bisect ? n === STEPS.length : since >= (BAD - 1) * LINEAR + 250;
  const steps = bisect ? Math.min(STEPS.length, Math.max(0, Math.floor(since / SPAN) + 1)) : k;
  const range = n > 0 ? STEPS[n - 1] : { lo: 1, hi: COMMITS };

  const cellClass = (c: number) => {
    if (found && c === BAD) return s.bad;
    if (bisect) {
      const step = STEPS.slice(0, n).find((x) => x.mid === c);
      if (testing?.mid === c) return s.cur;
      const base = step ? (step.bad ? s.bad : s.pass) : '';
      return c < range.lo || c > range.hi ? `${base} ${s.out}` : base;
    }
    if (c < k) return s.pass;
    return c === k ? s.cur : '';
  };

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.row}>
          <span className={s.label}>64 commits</span>
          <span className={s.count}>Steps {steps}</span>
        </div>
        <div className={s.grid}>
          {Array.from({ length: COMMITS }, (_, i) => (
            <span key={i} className={`${s.cell} ${cellClass(i + 1)}`} />
          ))}
        </div>
        <div className={`${s.verdict} ${found ? s.show : ''} ${bisect ? s.good : s.bad}`}>
          {bisect ? `Found #${BAD} in ${STEPS.length} steps` : `Found #${BAD} after ${BAD} steps`}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo bisect={false} />;
export const After = () => <Demo bisect />;
