'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6500;
const FIRST = 800;
const GAP = 600;
const VERDICT = 3600;

// State, tax rate on $100 from the official table, what the buggy function returned.
const ROWS: [string, string, string][] = [
  ['Texas', '$6.25', '$6.25'],
  ['Ohio', '$5.75', '$5.75'],
  ['California', '$7.25', '$6.25'],
  ['Florida', '$6.00', '$6.00'],
];

function Mark({ bad }: { bad: boolean }) {
  return (
    <svg className={`${s.mark} ${bad ? s.bad : s.good}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {bad ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 12l5 5L20 7" />}
    </svg>
  );
}

function Demo({ oracle }: { oracle: boolean }) {
  const { t } = useLoop(LOOP);
  const shown = t >= VERDICT;
  const fails = oracle ? 1 : 0;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <code className={s.title}>salesTax($100)</code>
          <span className={s.tag}>{oracle ? 'Tax table' : 'Is a number'}</span>
        </div>
        <div className={`${s.row} ${s.cols}`}>
          <span>State</span>
          <span className={s.num}>Result</span>
          <span className={s.num}>Right answer</span>
          <span />
        </div>
        <ul className={s.rows}>
          {ROWS.map(([state, right, got], i) => {
            const on = t >= FIRST + i * GAP;
            const bad = oracle && right !== got;
            return (
              <li key={state} className={s.row}>
                <span>{state}</span>
                <code className={`${s.num} ${s.mono} ${on && bad ? s.bad : ''}`}>{got}</code>
                <code className={`${s.num} ${s.mono} ${oracle ? '' : s.muted}`}>{oracle ? right : 'any number'}</code>
                <span className={s.markWrap} data-on={on}><Mark bad={bad} /></span>
              </li>
            );
          })}
        </ul>
        <div className={s.foot}>
          <span className={`${s.verdict} ${oracle ? s.good : s.bad}`} data-on={shown}>
            {oracle ? `${fails} test fails: wrong rate caught` : '4 of 4 pass, wrong tax shipped'}
          </span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo oracle={false} />;
export const After = () => <Demo oracle />;
