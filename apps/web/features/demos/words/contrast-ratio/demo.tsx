'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5200;
const MEASURE = 900;
const END = 4600;

function Demo({ strong }: { strong: boolean }) {
  const { t } = useLoop(LOOP);
  const measured = t >= MEASURE && t < END;
  const tone = strong ? s.strong : s.weak;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.title}>Sign in</div>
        <div className={s.field}>maya@example.com</div>
        <div className={`${s.helper} ${tone} ${measured ? s.ring : ''}`}>We never share your email</div>
        <button type="button" tabIndex={-1} className={`${s.btn} ${tone}`}>Continue</button>
      </div>
      <div className={`${s.readout} ${strong ? s.good : s.bad} ${measured ? s.show : ''}`}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {strong ? <path d="M5 12l5 5L20 7" /> : <path d="M6 6l12 12M18 6L6 18" />}
        </svg>
        <span className={s.ratio}>{strong ? '7.0 : 1' : '2.1 : 1'}</span>
        <span className={s.note}>{strong ? 'Easy to read' : 'Hard to read'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo strong={false} />;
export const After = () => <Demo strong />;
