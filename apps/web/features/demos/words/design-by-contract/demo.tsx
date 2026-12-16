'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const CALL = 800;
const TOTAL = 1700;
const INVOICE = 2600;
const RESULT = 3500;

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
const Arrow = () => (
  <svg className={s.arrow} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function Demo({ contract }: { contract: boolean }) {
  const { t } = useLoop(LOOP);
  const on = (ms: number) => (t >= ms && t < RESET ? s.in : '');
  const failed = contract && t >= TOTAL && t < RESET;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.code}>orderTotal(quantity, price) {'{'}</div>
        <div className={`${s.code} ${contract ? '' : s.muted} ${failed ? s.hit : ''}`}>{contract ? '  require(quantity >= 1)' : '  // no checks'}</div>
        <div className={s.code}>{'  return quantity * price'}</div>
        <div className={s.code}>{'}'}</div>
      </div>

      <div className={s.flow}>
        <div className={`${s.box} ${s.fade} ${on(CALL)}`}>
          <span className={s.name}>Call</span>
          <span className={s.value}>-3 x $20</span>
        </div>
        <Arrow />
        <div className={`${s.box} ${s.fade} ${on(TOTAL)} ${s.bad}`}>
          <span className={s.name}>Total</span>
          <span className={s.value}>{contract ? 'Error' : '-$60'}</span>
        </div>
        <Arrow />
        <div className={`${s.box} ${s.fade} ${on(INVOICE)} ${contract ? s.none : s.bad}`}>
          <span className={s.name}>Invoice</span>
          <span className={s.value}>{contract ? 'none' : '-$60'}</span>
        </div>
      </div>

      <div className={`${s.out} ${on(RESULT)} ${contract ? s.good : s.bad}`}>
        {contract ? <Check /> : <Cross />}
        {contract ? 'Stopped at the call: quantity -3' : 'A negative total went on'}
      </div>
    </div>
  );
}

export const Before = () => <Demo contract={false} />;
export const After = () => <Demo contract />;
