'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const LATER = 2000; // the second address is asked for
const FIRST = 2400; // first file changes
const STEP = 140;
const RESULT = 4400;
const FILES = 14;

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

function Demo({ plural }: { plural: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const later = live && t >= LATER;
  const changes = plural ? 2 : FILES; // files the new feature touches
  const lit = live && t >= FIRST ? Math.min(changes, Math.floor((t - FIRST) / STEP) + 1) : 0;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>{later ? 'Day 90: add a second address' : 'Day 1: one address'}</div>
        <div className={s.code}>{plural ? 'user.addresses = ["12 Oak St"]' : 'user.address = "12 Oak St"'}</div>
      </div>

      <div className={s.card}>
        <div className={s.top}>
          <span className={s.head}>Files to change</span>
          <span className={`${s.count} ${lit ? (plural ? s.good : s.bad) : ''}`}>{lit}</span>
        </div>
        <div className={s.files}>
          {Array.from({ length: FILES }, (_, i) => (
            <i key={i} className={`${s.file} ${i < lit ? (plural ? s.litGood : s.litBad) : ''}`} />
          ))}
        </div>
      </div>

      <div className={`${s.out} ${live && t >= RESULT ? s.in : ''} ${plural ? s.good : s.bad}`}>
        {plural ? <Check /> : <Cross />}
        {plural ? 'Small change' : 'Big rewrite'}
      </div>
    </div>
  );
}

export const Before = () => <Demo plural={false} />;
export const After = () => <Demo plural />;
