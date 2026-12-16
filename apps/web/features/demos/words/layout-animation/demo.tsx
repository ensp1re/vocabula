'use client';

import type { CSSProperties } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5200;
const AIM = 300;
const REMOVE = 1500;
const RESET = 4000;
const PITCH = 30;
const NAMES = ['Design review', 'Standup', 'Lunch', 'Retro', 'Planning'];
const GONE = 2; // the row that gets removed

function Demo({ animated }: { animated: boolean }) {
  const { t } = useLoop(LOOP);
  const gone = t >= REMOVE && t < RESET;

  return (
    <div className={`${s.root} ${animated ? s.animated : ''}`}>
      <div className={`${s.list} ${gone ? s.gone : ''}`}>
        {NAMES.map((name, i) => {
          const slot = gone && i > GONE ? i - 1 : i;
          return (
            <div
              key={name}
              className={`${s.row} ${gone && i === GONE ? s.out : ''}`}
              style={{ '--y': `${slot * PITCH}px` } as CSSProperties}
            >
              <span>{name}</span>
              <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          );
        })}
        <svg className={s.cursor} data-in={t >= AIM && t < REMOVE + 300} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.cap} ${animated ? s.good : s.bad}`}>{animated ? 'Rows slide up' : 'Rows jump up'}</div>
    </div>
  );
}

export const Before = () => <Demo animated={false} />;
export const After = () => <Demo animated />;
