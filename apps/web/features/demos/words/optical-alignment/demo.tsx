'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const NUDGE = 4; // a right-pointing triangle 22 px wide has its weight 3.7 px left of its box center

function Demo({ optical }: { optical: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5200;

  return (
    <div className={s.root}>
      <div className={s.btn}>
        <span className={s.guide} data-show={show} />
        <svg
          className={s.tri}
          style={{ transform: `translateX(${optical ? NUDGE : 0}px)` }}
          width="22"
          height="26"
          viewBox="0 0 22 26"
          aria-hidden
        >
          <path d="M0 0L22 13L0 26Z" fill="#fff" />
          {/* The visual center of the triangle: a third of its width from the flat side. */}
          <circle className={s.dot} data-show={show} cx="7.33" cy="13" r="2" fill={optical ? 'var(--good)' : 'var(--bad)'} />
        </svg>
      </div>
      <p className={s.quote}>“Centered by eye, not by math.”</p>
      <div className={`${s.readout} ${optical ? s.good : s.bad}`}>{optical ? 'Looks centered' : 'Looks shifted left'}</div>
    </div>
  );
}

export const Before = () => <Demo optical={false} />;
export const After = () => <Demo optical />;
