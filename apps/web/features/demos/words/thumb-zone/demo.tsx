'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const REACH = 700;
const TAP = 1700;
const RESET = 4300;

// Positions inside the 104 x 150 screen. The thumb starts at the bottom right.
const REST = [84, 136];
const BUTTON_BEFORE = [28, 22]; // top left
const BUTTON_AFTER = [52, 126]; // bottom, inside the zone

function Demo({ low }: { low: boolean }) {
  const { t } = useLoop(LOOP);
  const target = low ? BUTTON_AFTER : BUTTON_BEFORE;
  // Before: the thumb stretches but stops at 55% of the way.
  const k = low ? 1 : 0.55;
  const out = t >= REACH && t < RESET;
  const tip = out
    ? [REST[0] + (target[0] - REST[0]) * k, REST[1] + (target[1] - REST[1]) * k]
    : REST;
  const pressed = low && t >= TAP && t < RESET;

  return (
    <div className={s.root}>
      <div className={s.phone}>
        <span className={s.zone} />
        <span className={s.bar} />
        <span className={s.line} />
        <span className={s.line} />
        <span className={s.line} />
        <span
          className={`${s.post} ${low ? s.low : s.high} ${pressed ? s.done : ''}`}
        >
          Post
        </span>
        <span className={`${s.thumb} ${low && t >= TAP && t < TAP + 150 ? s.press : ''}`} style={{ transform: `translate(${tip[0]}px, ${tip[1]}px)` }} />
      </div>
      <div className={s.read}>
        <span className={s.legend}>
          <span className={s.swatch} />
          Easy reach
        </span>
        <span className={`${s.result} ${t >= 1200 && t < RESET ? s.show : ''} ${low ? s.good : s.bad}`}>
          {low ? 'In reach' : 'Out of reach'}
        </span>
      </div>
    </div>
  );
}

export const Before = () => <Demo low={false} />;
export const After = () => <Demo low />;
