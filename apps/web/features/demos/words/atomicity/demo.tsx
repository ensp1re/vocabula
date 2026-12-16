'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const TAKE = 800; // step 1: take $50 from A
const CRASH = 2200; // the server stops before step 2
const UNDO = 2900; // After: the transaction rolls back
const RESET = 5800;

type Mark = 'done' | 'fail' | 'idle';

function Icon({ kind }: { kind: Mark }) {
  const tone = kind === 'done' ? s.good : kind === 'fail' ? s.bad : s.muted;
  return (
    <svg className={`${s.mark} ${tone}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === 'done' && <path d="M5 12.5l4.5 4.5L19 7" />}
      {kind === 'fail' && <path d="M6 6l12 12M18 6L6 18" />}
      {kind === 'idle' && <circle cx="12" cy="12" r="3" />}
    </svg>
  );
}

function Demo({ transaction }: { transaction: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const at = (ms: number) => live && t >= ms;

  const undone = transaction && at(UNDO);
  // Before: step 1 is saved at once. After: it stays open until step 2 finishes, so it can be undone.
  const a = at(TAKE) && !undone ? 50 : 100;
  const total = a + 20;

  const step1: Mark = undone ? 'idle' : at(TAKE) ? 'done' : 'idle';
  const step2: Mark = at(CRASH) ? 'fail' : 'idle';

  let msg = '';
  let tone = s.muted;
  if (transaction && at(UNDO)) [msg, tone] = ['Rolled back, nothing lost', s.good];
  else if (at(CRASH)) [msg, tone] = ['Server crashed', s.bad];
  else if (transaction && at(TAKE)) msg = 'Transaction open';

  return (
    <div className={s.root}>
      <div className={s.accounts}>
        <div className={`${s.acct} ${transaction && at(TAKE) && !undone ? s.pending : ''}`}>
          <span className={s.aname}>Account A</span>
          <span className={s.num}>${a}</span>
        </div>
        <svg className={s.arrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
        <div className={s.acct}>
          <span className={s.aname}>Account B</span>
          <span className={s.num}>$20</span>
        </div>
      </div>

      <ul className={s.steps}>
        <li className={s.step}><Icon kind={step1} /><span>Take $50 from A</span></li>
        <li className={s.step}><Icon kind={step2} /><span>Add $50 to B</span></li>
      </ul>

      <div className={`${s.msg} ${tone}`}>{msg}</div>

      <div className={`${s.total} ${at(CRASH) ? s.in : ''} ${total === 120 ? s.good : s.bad}`}>
        <span>Total ${total}</span>
        <span>{total === 120 ? 'Correct' : '$50 lost'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo transaction={false} />;
export const After = () => <Demo transaction />;
