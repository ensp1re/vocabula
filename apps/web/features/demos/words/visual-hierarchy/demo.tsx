'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const STEP = 500;
// Where the eye lands. Without a hierarchy it wanders. With one it goes to the total, then to Pay now.
const WANDER = ['mouse', 'total', 'shipping', 'save', 'tax', 'pay', 'mouse', 'tax', 'save', 'total', 'shipping', 'pay'];
const ROWS = [
  { id: 'mouse', label: 'Wireless mouse', price: '$24.00' },
  { id: 'shipping', label: 'Shipping', price: '$4.00' },
  { id: 'tax', label: 'Tax', price: '$2.10' },
];

function Demo({ ranked }: { ranked: boolean }) {
  const { t } = useLoop(LOOP);
  const gaze = ranked ? (t < 3000 ? 'total' : 'pay') : WANDER[Math.floor(t / STEP)];

  return (
    <div className={s.root}>
      <div className={`${s.card} ${ranked ? s.ranked : ''}`}>
        <div className={s.row}>Order summary</div>
        {ROWS.map((r) => (
          <div key={r.id} className={s.row} data-gaze={gaze === r.id}>
            <span>{r.label}</span>
            <span>{r.price}</span>
          </div>
        ))}
        <div className={`${s.row} ${s.total}`} data-gaze={gaze === 'total'}>
          <span>Total</span>
          <span>$30.10</span>
        </div>
        <div className={s.btns}>
          <button type="button" tabIndex={-1} className={`${s.btn} ${s.save}`} data-gaze={gaze === 'save'}>
            Save for later
          </button>
          <button type="button" tabIndex={-1} className={`${s.btn} ${s.pay}`} data-gaze={gaze === 'pay'}>
            Pay now
          </button>
        </div>
      </div>
      <div className={`${s.readout} ${ranked ? s.good : s.bad}`}>
        {ranked ? 'Eye goes to the total, then Pay now' : 'The eye has no place to start'}
      </div>
    </div>
  );
}

export const Before = () => <Demo ranked={false} />;
export const After = () => <Demo ranked />;
