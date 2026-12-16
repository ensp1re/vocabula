'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const CLICKS = [1000, 1200]; // a double click
const REPLY = 2400; // the payment takes 1.4 s on both sides
const CURSOR_IN = 400;
const CURSOR_OUT = 3600;
const RESET = 5600;
const STATES = ['idle', 'paying', 'paid'] as const;

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

function Demo({ machine }: { machine: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const clicks = live ? CLICKS.filter((ms) => t >= ms).length : 0;
  const pressed = live && CLICKS.some((ms) => t >= ms && t < ms + 120);

  // Before: each click starts its own charge. After: a click in "paying" is ignored.
  const state = !live || clicks === 0 ? 'idle' : t >= REPLY ? 'paid' : 'paying';
  const charges = live ? CLICKS.filter((ms) => t >= ms + (REPLY - CLICKS[0])).length : 0;
  const rows = machine ? Math.min(charges, 1) : charges;
  const busy = machine && state === 'paying';
  const ignored = machine && live && t >= CLICKS[1] && t < RESET - 1200;

  return (
    <div className={s.root}>
      <div className={s.panel}>
        <div className={s.top}>
          <span className={s.title}>Checkout</span>
          <div className={s.btnWrap}>
            <button type="button" tabIndex={-1} disabled={machine && state !== 'idle'} className={`${s.pay} ${pressed ? s.press : ''}`}>
              {busy ? <span className={s.spin} /> : machine && state === 'paid' ? 'Paid' : 'Pay $40'}
            </button>
            <svg className={s.cursor} data-in={t >= CURSOR_IN && t < CURSOR_OUT} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
        </div>
        <div className={`${s.note} ${ignored ? s.show : ''}`}>Ignored in paying</div>
      </div>

      <div className={s.charges}>
        <div className={s.head}>Charges</div>
        {[0, 1].map((i) => (
          <div key={i} className={`${s.row} ${i < rows ? s.in : ''} ${!machine && i === 1 ? s.bad : ''}`}>
            <span>Charged $40</span>
            {machine ? <span className={s.good}><Check /></span> : i === 1 && <span>Charged twice</span>}
          </div>
        ))}
      </div>

      {machine && (
        <div className={s.diagram}>
          {STATES.map((name, i) => (
            <span key={name} className={s.step}>
              {i > 0 && <i className={s.arrow}>→</i>}
              <b className={`${s.pill} ${state === name ? s.on : ''}`}>{name}</b>
            </span>
          ))}
          <b className={`${s.pill} ${s.failed}`}>failed</b>
        </div>
      )}
    </div>
  );
}

export const Before = () => <Demo machine={false} />;
export const After = () => <Demo machine />;
