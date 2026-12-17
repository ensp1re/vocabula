'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;

function Demo({ roomy }: { roomy: boolean }) {
  const { t } = useLoop(LOOP);
  // Stripes mark the empty space inside the card.
  const show = t >= 800 && t < 5200;

  return (
    <div className={s.root}>
      <div className={`${s.card} ${roomy ? s.roomy : ''}`} data-show={show}>
        <div className={s.name}>Oak chair</div>
        <div className={s.price}>$240</div>
        <div className={s.btn}>Add to cart</div>
      </div>
      <div className={`${s.readout} ${roomy ? s.good : s.bad}`}>
        {roomy ? 'Empty space frames the content' : 'No room around the content'}
      </div>
    </div>
  );
}

export const Before = () => <Demo roomy={false} />;
export const After = () => <Demo roomy />;
