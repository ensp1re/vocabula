'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const RESULT = 3600;
const ROWS = [
  { label: 'Form', value: 'ann@x.com', at: 800 },
  { label: 'Import', value: 'bob@', at: 2200 },
];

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

function Demo({ parsed }: { parsed: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.code}>save(email: {parsed ? 'Email' : 'string'})</div>
        {ROWS.map((row, i) => {
          const shown = live && t >= row.at;
          const done = live && t >= row.at + 700;
          const ok = i === 0;
          return (
            <div key={row.label} className={`${s.row} ${s.fade} ${shown ? s.in : ''}`}>
              <span className={s.label}>{row.label}</span>
              <span className={s.value}>{row.value}</span>
              <b className={`${s.pill} ${parsed && ok ? s.email : ''}`}>{parsed && ok ? 'Email' : 'string'}</b>
              <span className={`${s.status} ${s.fade} ${done ? s.in : ''} ${ok ? s.good : s.bad}`}>
                {ok ? <Check /> : <Cross />}
                {ok ? 'Saved' : parsed ? 'Type error' : 'Saved'}
              </span>
            </div>
          );
        })}
      </div>

      <div className={`${s.out} ${live && t >= RESULT ? s.in : ''} ${parsed ? s.good : s.bad}`}>
        {parsed ? <Check /> : <Cross />}
        {parsed ? 'A bad email cannot be saved' : 'A bad email was saved'}
      </div>
    </div>
  );
}

export const Before = () => <Demo parsed={false} />;
export const After = () => <Demo parsed />;
