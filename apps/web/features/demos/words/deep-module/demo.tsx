'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const RESULT = 3000;
const STEPS = ['validate', 'resize', 'sign', 'send', 'retry', 'log'];
const PAGES = ['Page A', 'Page B'];

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const Cross = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

function Demo({ deep }: { deep: boolean }) {
  const { t } = useLoop(LOOP);
  const on = (ms: number) => (t >= ms && t < RESET ? s.in : '');

  return (
    <div className={s.root}>
      <div className={s.cols}>
        {PAGES.map((page, p) => (
          <div key={page} className={s.card}>
            <div className={s.head}>{page}</div>
            {deep ? (
              <>
                <div className={`${s.line} ${s.fade} ${on(600)}`}>
                  <span>upload(file)</span>
                  <span className={s.good}><Check /></span>
                </div>
                <div className={`${s.box} ${s.fade} ${on(1200)}`}>6 steps inside</div>
              </>
            ) : (
              STEPS.map((name, i) => {
                const skipped = p === 1 && name === 'sign';
                return (
                  <div key={name} className={`${s.line} ${s.fade} ${on(600 + i * 300)} ${skipped ? s.skipped : ''}`}>
                    <span>{name}(f)</span>
                    <span className={skipped ? s.bad : s.good}>{skipped ? <Cross /> : <Check />}</span>
                  </div>
                );
              })
            )}
          </div>
        ))}
      </div>

      <div className={`${s.out} ${on(RESULT)} ${deep ? s.good : s.bad}`}>
        {deep ? <Check /> : <Cross />}
        {deep ? 'One call, nothing to forget' : 'Page B forgot sign'}
      </div>
    </div>
  );
}

export const Before = () => <Demo deep={false} />;
export const After = () => <Demo deep />;
