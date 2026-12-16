'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const FIRST = 400;
const STEP = 200;
const MARK = 3000;
const RESULT = 3400;

const NESTED = [
  'function charge(order) {',
  '  if (order.user) {',
  '    if (order.items.length) {',
  '      if (order.card) {',
  '        if (order.card.ok) {',
  '          pay(order)',
  '        }',
  '      }',
  '    }',
  '  }',
  '}',
];
const GUARDED = [
  'function charge(order) {',
  '  if (!order.user) return',
  '  if (!order.items.length) return',
  '  if (!order.card) return',
  '  if (!order.card.ok) return',
  '  pay(order)',
  '}',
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

function Demo({ guarded }: { guarded: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const lines = guarded ? GUARDED : NESTED;

  return (
    <div className={s.root}>
      <div className={s.card}>
        {lines.map((text, i) => (
          <div
            key={i}
            className={`${s.line} ${s.fade} ${live && t >= FIRST + i * STEP ? s.in : ''} ${text.includes('pay(') && live && t >= MARK ? s.main : ''}`}
          >
            {text}
          </div>
        ))}
      </div>

      <div className={`${s.out} ${live && t >= RESULT ? s.in : ''} ${guarded ? s.good : s.bad}`}>
        {guarded ? <Check /> : <Cross />}
        {guarded ? 'Main logic is flat' : 'Main logic is 4 levels deep'}
      </div>
    </div>
  );
}

export const Before = () => <Demo guarded={false} />;
export const After = () => <Demo guarded />;
