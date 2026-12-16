'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 8000;
const CELLS = 16;
const SMALL = [3, 4, 3, 2];

function Arrow({ left }: { left?: boolean }) {
  return (
    <svg className={s.arrow} width="14" height="12" viewBox="0 0 14 12" aria-hidden style={left ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M1 6h11M8 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Demo({ pressure }: { pressure: boolean }) {
  const { t } = useLoop(LOOP);
  const grow = Math.floor((t * 3) / 1000); // the producer sends 4 per second, the consumer takes 1
  const q = pressure ? (t < 1000 ? grow : SMALL[Math.floor((t - 1000) / 500) % SMALL.length]) : Math.min(CELLS, grow);
  const crashed = q >= CELLS;
  const slowed = pressure && t >= 800;
  const pct = (q / CELLS) * 100;

  return (
    <div className={s.root}>
      <div className={`${s.card} ${s.body}`}>
        <div className={s.pipe}>
          <span className={s.box}>
            Producer
            <b className={slowed ? s.good : ''}>{slowed ? '1/s' : '4/s'}</b>
          </span>
          <Arrow />
          <span className={s.queue}>
            {Array.from({ length: CELLS }, (_, i) => (
              <span key={i} className={`${s.cell} ${i < q ? (crashed ? s.full : s.on) : ''}`} />
            ))}
          </span>
          <Arrow />
          <span className={s.box}>
            Consumer
            <b>1/s</b>
          </span>
        </div>
        <div className={`${s.signal} ${slowed ? '' : s.hide}`}>
          <Arrow left />
          Slow down
        </div>
        <div className={s.mem}>
          Memory
          <span className={s.bar}>
            <span className={`${s.barFill} ${pct > 70 ? s.full : ''}`} style={{ width: `${pct}%` }} />
          </span>
        </div>
      </div>
      <div className={s.read}>
        <span>Queue: {q} items</span>
        <span className={`${s.tag} ${pressure ? s.good : s.bad} ${pressure ? (t >= 2000 ? '' : s.hide) : crashed ? '' : s.hide}`}>
          {pressure ? 'Stays small' : 'Out of memory'}
        </span>
      </div>
    </div>
  );
}

export const Before = () => <Demo pressure={false} />;
export const After = () => <Demo pressure />;
