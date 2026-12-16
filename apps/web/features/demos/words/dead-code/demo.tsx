'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const DELETE = 1000; // After: the old helper is removed
const PICK = 2000; // the AI reads the file and picks a helper to copy
const WRITE = 2800;
const RESULT = 3800;

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const Cross = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

function Demo({ deleted }: { deleted: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const gone = deleted && live && t >= DELETE;
  const picked = live && t >= PICK;
  const copy = deleted ? 'formatDate' : 'formatDateOld';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>utils.ts</div>
        <div className={`${s.row} ${picked && deleted ? s.pick : ''}`}>
          <span>formatDate(d)</span>
        </div>
        <div className={`${s.row} ${s.fade} ${gone ? '' : s.in} ${picked && !deleted ? s.pick : ''}`}>
          <span className={gone ? s.struck : ''}>formatDateOld(d)</span>
          <b className={s.tag}>unused</b>
        </div>
      </div>

      <div className={s.card}>
        <div className={s.head}>report.ts</div>
        <div className={`${s.row} ${s.fade} ${live && t >= WRITE ? s.in : ''}`}>
          <span>label = <span className={deleted ? s.good : s.bad}>{copy}(d)</span></span>
        </div>
      </div>

      <div className={`${s.out} ${live && t >= RESULT ? s.in : ''} ${deleted ? s.good : s.bad}`}>
        {deleted ? <Check /> : <Cross />}
        {deleted ? 'Copied the right pattern' : 'Copied the old pattern'}
      </div>
    </div>
  );
}

export const Before = () => <Demo deleted={false} />;
export const After = () => <Demo deleted />;
