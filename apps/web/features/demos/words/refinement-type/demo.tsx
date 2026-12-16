'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const INPUT = 1000; // 150 is entered
const CHECK = 1900; // After: the type rejects it
const PRICE = 2700; // Before: the price goes negative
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

function Demo({ refined }: { refined: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const on = (ms: number) => (live && t >= ms ? s.in : '');
  const rejected = refined && live && t >= CHECK;
  const negative = !refined && live && t >= PRICE;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.code}>discount: {refined ? 'Percent' : 'number'}</div>
        <div className={`${s.code} ${s.muted}`}>{refined ? '// 0 to 100 only' : '// any number'}</div>
      </div>

      <div className={s.card}>
        <div className={s.track}>
          <div className={s.range} />
          <div className={s.outside} />
          <span className={`${s.tick} ${s.zero}`}>0</span>
          <span className={`${s.tick} ${s.hundred}`}>100</span>
          <div className={`${s.marker} ${s.fade} ${on(INPUT)} ${rejected ? s.rejected : ''}`}>
            <span className={s.bubble}>
              150{rejected && <Cross />}
            </span>
            <i className={s.dot} />
          </div>
        </div>
        <div className={s.price}>
          <span className={s.muted}>Price after discount</span>
          <b className={`${s.value} ${negative ? s.bad : ''}`}>{negative ? '-$20' : '$40'}</b>
        </div>
      </div>

      <div className={`${s.out} ${on(RESULT)} ${refined ? s.good : s.bad}`}>
        {refined ? <Check /> : <Cross />}
        {refined ? '150 rejected, price stays $40' : 'The price is below $0'}
      </div>
    </div>
  );
}

export const Before = () => <Demo refined={false} />;
export const After = () => <Demo refined />;
