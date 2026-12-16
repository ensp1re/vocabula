'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const GO = 700;
const RESET = 3600;

function Demo({ spring }: { spring: boolean }) {
  const { t } = useLoop(LOOP);
  const moved = t >= GO && t < RESET;

  return (
    <div className={`${s.root} ${spring ? s.spring : s.ease}`}>
      <div className={s.track}>
        <div className={s.slot} />
        <div className={`${s.card} ${moved ? s.moved : ''}`}>
          <i />
          <i />
        </div>
      </div>
      <div className={`${s.cap} ${spring ? s.good : s.bad}`}>{spring ? 'Passes the slot, then settles' : 'Slows down and stops'}</div>
    </div>
  );
}

export const Before = () => <Demo spring={false} />;
export const After = () => <Demo spring />;
