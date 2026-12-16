'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const PRICES = [
  { name: 'Mouse', whole: '11', cents: '11' },
  { name: 'Cable', whole: '8', cents: '88' },
  { name: 'Dock', whole: '118', cents: '80' },
];

const two = (n: number) => String(n).padStart(2, '0');
// Centiseconds as mm:ss.cc. The value steps by 11 so the digits keep changing.
const clock = (cs: number) => `${two(Math.floor(cs / 6000))}:${two(Math.floor(cs / 100) % 60)}.${two(cs % 100)}`;

function Demo({ tabular }: { tabular: boolean }) {
  const { t } = useLoop(LOOP);
  const cs = 1100 + Math.floor(t / 50) * 11;

  return (
    <div className={s.root}>
      <div className={`${s.card} ${tabular ? s.tabular : ''}`}>
        <div className={s.label}>Elapsed</div>
        <div className={s.timer}>{clock(cs)}</div>
        <div className={s.list}>
          {PRICES.map((p) => (
            <div key={p.name} className={s.row}>
              <span className={s.name}>{p.name}</span>
              <span>
                ${p.whole}.<span className={s.cents}>{p.cents}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={`${s.readout} ${tabular ? s.good : s.bad}`}>{tabular ? 'Numbers stay in place' : 'Numbers jump and drift'}</div>
    </div>
  );
}

export const Before = () => <Demo tabular={false} />;
export const After = () => <Demo tabular />;
