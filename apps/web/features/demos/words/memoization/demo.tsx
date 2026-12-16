'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6800;
const START = 600;
const KEY = 250; // one key press every 250 ms
const OUT = 6400;
const TEXT = 'Leave at the door';
const LAG = 3; // Before: the screen is 3 keys behind

function Demo({ cached }: { cached: boolean }) {
  const { t } = useLoop(LOOP);
  const typed = t < START || t >= OUT ? 0 : Math.min(TEXT.length, Math.floor((t - START) / KEY) + 1);
  const finished = typed === TEXT.length && t >= START + TEXT.length * KEY + 300;
  const shown = cached || finished ? typed : Math.max(0, typed - LAG);
  const runs = cached ? (typed > 0 ? 1 : 0) : typed;
  const busy = !cached && typed > 0 && !finished;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.row}>
          <span className={s.label}>Order total</span>
          <span className={s.total}>$184.50</span>
        </div>
        <div className={s.row}>
          <span className={s.label}>Calculated</span>
          <span className={`${s.runs} ${cached ? s.good : s.bad}`}>
            {runs} {runs === 1 ? 'time' : 'times'}
          </span>
          <i className={`${s.busy} ${busy ? s.on : ''}`} />
        </div>
        <div className={s.field}>
          <span className={s.label}>Note</span>
          <div className={s.input}>
            <span className={s.text}>{TEXT.slice(0, shown)}</span>
            <i className={s.caret} />
          </div>
        </div>
        <div className={`${s.result} ${cached ? s.good : s.bad}`} data-on={typed > 6 && t < OUT}>
          {cached ? 'Typing is instant' : 'Typing lags'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo cached={false} />;
export const After = () => <Demo cached />;
