'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 8000;
const ACTIONS = ['Add mug', 'Set qty 2', 'Remove pen'] as const;
const RUN = [700, 2600, 4500]; // when each action runs
const CHECK = [1100, 3000, 4900]; // when the check after it runs
const ORDER = 5800; // Before only: the order goes out

type Line = { name: string; qty: number; unit: number };
const PEN: Line = { name: 'Pen', qty: 1, unit: 12 };
const BOOK: Line = { name: 'Book', qty: 1, unit: 18 };

const sum = (lines: (Line | null)[]) => lines.reduce((n, l) => n + (l ? l.qty * l.unit : 0), 0);

// The cart after each step. Slots stay in place so rows do not move.
const CARTS: (Line | null)[][] = [
  [PEN, BOOK, null],
  [PEN, BOOK, { name: 'Mug', qty: 1, unit: 6 }],
  [PEN, BOOK, { name: 'Mug', qty: 2, unit: 6 }],
  [null, BOOK, { name: 'Mug', qty: 2, unit: 6 }],
];
// The bug: "Remove pen" removes the line but forgets to update the total.
const TOTALS = [30, 36, 42, 42];

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={ok ? 'M5 12.5l4.5 4.5L19 7' : 'M6 6l12 12M18 6L6 18'} />
    </svg>
  );
}

function Demo({ checked }: { checked: boolean }) {
  const { t } = useLoop(LOOP);
  const step = RUN.filter((ms) => t >= ms).length; // 0 to 3
  const checks = CHECK.filter((ms) => t >= ms).length; // checks that have run
  const lines = CARTS[step];
  const total = TOTALS[step];
  const linesSum = sum(lines);
  const broken = checked && checks === 3;
  const active = step > checks ? step - 1 : -1; // action that ran, check not yet shown
  const lastOk = checks > 0 && checks < 3;

  return (
    <div className={s.root}>
      <div className={s.cart}>
        {lines.map((l, i) => (
          <div key={i} className={`${s.line} ${l ? '' : s.gone}`}>
            <span>{(l ?? CARTS[0][i] ?? { name: 'Mug' }).name}</span>
            <span className={s.qty}>×{l?.qty ?? 1}</span>
            <span className={s.price}>${l ? l.qty * l.unit : 0}</span>
          </div>
        ))}
        <div className={`${s.line} ${s.total} ${broken ? s.bad : ''}`}>
          <span>Total</span>
          <span className={s.qty} />
          <span className={s.price}>${total}</span>
        </div>
      </div>

      <div className={s.actions}>
        {ACTIONS.map((a, i) => {
          const state = broken && i === 2 ? s.fail : i === active ? s.run : i < step ? s.done : '';
          return (
            <span key={a} className={`${s.chip} ${state}`}>
              {a}
            </span>
          );
        })}
      </div>

      <div className={s.check}>
        {checked && lastOk && (
          <div className={`${s.result} ${s.ok}`}>
            <Mark ok /> total = sum of lines
          </div>
        )}
        {broken && (
          <>
            <div className={`${s.result} ${s.bad}`}>
              <Mark ok={false} /> total {total} ≠ lines {linesSum}
            </div>
            <div className={s.by}>Broken by: {ACTIONS[2]}</div>
          </>
        )}
        {!checked && t >= ORDER && <div className={s.placed}>Order placed</div>}
      </div>
    </div>
  );
}

export const Before = () => <Demo checked={false} />;
export const After = () => <Demo checked />;
