'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const CLICK = 800; // both buyers click Buy at the same moment
const READ = 1200;
const BUY = 2000;
const SECOND = 2600;
const DONE = 2900;
const RESET = 5600;

function Demo({ atomic }: { atomic: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const at = (ms: number) => live && t >= ms;

  // Before: both buyers read stock 1, so both buy. After: check and decrease are one step.
  const stock = !at(BUY) ? 1 : atomic || !at(SECOND) ? 0 : -1;
  const pressed = live && t >= CLICK && t < CLICK + 150;

  const status = (second: boolean): [string, string] => {
    if (at(BUY)) return second && atomic ? ['Sold out', s.muted] : ['Bought', s.good];
    if (at(READ)) return second && atomic ? ['Waits', s.muted] : atomic ? ['Check and buy', s.muted] : ['Read stock: 1', s.muted];
    return ['', s.muted];
  };

  return (
    <div className={s.root}>
      <div className={s.stock}>
        <span className={s.label}>Last sneaker, stock</span>
        <span className={`${s.num} ${stock < 0 ? s.bad : ''}`}>{stock}</span>
      </div>

      <div className={s.buyers}>
        {[false, true].map((second) => {
          const [text, tone] = status(second);
          return (
            <div key={String(second)} className={s.buyer}>
              <span className={s.who}>{second ? 'Buyer B' : 'Buyer A'}</span>
              <button type="button" tabIndex={-1} className={`${s.buy} ${pressed ? s.press : ''}`}>Buy</button>
              <span className={`${s.text} ${tone}`}>{text}</span>
            </div>
          );
        })}
      </div>

      <div className={`${s.result} ${at(DONE) ? s.in : ''} ${atomic ? s.good : s.bad}`}>
        {atomic ? 'Sold once' : 'Sold twice'}
      </div>
    </div>
  );
}

export const Before = () => <Demo atomic={false} />;
export const After = () => <Demo atomic />;
