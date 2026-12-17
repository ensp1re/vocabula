'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;

function Demo({ balanced }: { balanced: boolean }) {
  const { t } = useLoop(LOOP);
  const drop = t >= 700 && t < 5400;
  // Before: the heavy photo tips the beam to its side. After: a small dip, then level.
  const tilt = !drop ? 0 : balanced ? (t < 1100 ? -2 : 0) : -8;

  return (
    <div className={`${s.root} ${balanced ? s.balanced : ''}`}>
      <div className={s.card}>
        <svg className={s.photo} viewBox="0 0 140 64" preserveAspectRatio="xMidYMax slice" aria-hidden>
          <circle cx="96" cy="20" r="7" />
          <path d="M0 64L50 26L72 46L90 34L140 64Z" />
        </svg>
        <div className={s.text}>
          <div className={s.title}>Morning hike</div>
          <div className={s.meta}>3 km, 1 hour</div>
          <span className={s.btn}>Read</span>
        </div>
      </div>
      <div className={s.scale}>
        <div className={s.beam} style={{ transform: `rotate(${tilt}deg)` }}>
          <span className={`${s.weight} ${s.left}`} data-show={drop} />
          <span className={`${s.weight} ${s.right}`} data-show={drop} />
        </div>
        <svg className={s.pivot} width="16" height="12" viewBox="0 0 16 12" aria-hidden>
          <path d="M8 0L16 12H0Z" />
        </svg>
      </div>
      <div className={`${s.readout} ${balanced ? s.good : s.bad}`}>
        {balanced ? 'Both halves weigh the same' : 'The photo outweighs the text'}
      </div>
    </div>
  );
}

export const Before = () => <Demo balanced={false} />;
export const After = () => <Demo balanced />;
