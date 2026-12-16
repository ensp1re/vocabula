'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;

function Demo({ balanced }: { balanced: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 1000 && t < 5200;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <h3 className={`${s.heading} ${balanced ? s.balanced : ''}`}>
          Turn on instant email <span className={s.last} data-show={show && !balanced}>notifications</span>
        </h3>
        <p className={s.text}>Get an alert when someone replies.</p>
        <div className={s.btn}>Turn on</div>
      </div>
      <div className={`${s.readout} ${balanced ? s.good : s.bad}`} data-show={show}>
        {balanced ? 'Two lines, about the same length' : 'One word alone on line two'}
      </div>
    </div>
  );
}

export const Before = () => <Demo balanced={false} />;
export const After = () => <Demo balanced />;
