'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const UP = 1000;
const DOWN = 3400;

function Demo({ layered }: { layered: boolean }) {
  const { t } = useLoop(LOOP);
  const lifted = t >= UP && t < DOWN;

  return (
    <div className={s.root} data-scheme="light">
      <div className={s.stage}>
        <div className={`${s.card} ${layered ? s.layered : s.hard} ${lifted ? s.lifted : ''}`}>
          <div className={s.plan}>Pro plan</div>
          <div className={s.price}>$12 / month</div>
          <div className={s.btn} />
        </div>
      </div>
      <div className={`${s.note} ${layered ? s.good : s.bad}`}>{layered ? '3 soft shadows' : '1 hard shadow'}</div>
    </div>
  );
}

export const Before = () => <Demo layered={false} />;
export const After = () => <Demo layered />;
