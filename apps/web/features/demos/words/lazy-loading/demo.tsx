'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const COUNT = 20; // two columns, ten rows
const ROW = 46; // row height with gap
const VIEW = 100; // height of the window
const NEAR = ROW; // lazy: also load one row below the window
const SCROLL_START = 1200;
const SCROLL_END = 3200;
const SCROLL_MAX = 92;
const EAGER_LOAD = 1600; // 20 downloads share the network, so the first view is slow
const LAZY_LOAD = 400;

const scrollAt = (t: number) => {
  const p = Math.min(Math.max((t - SCROLL_START) / (SCROLL_END - SCROLL_START), 0), 1);
  return p * SCROLL_MAX;
};

function Demo({ lazy }: { lazy: boolean }) {
  const { t } = useLoop(LOOP);
  const top = (i: number) => Math.floor(i / 2) * ROW;
  // lazy: a download starts when the tile is within the window plus NEAR. eager: all start at once.
  const requested = (i: number, at: number) => (lazy ? top(i) < scrollAt(at) + VIEW + NEAR : at >= 100);
  const sent = Array.from({ length: COUNT }, (_, i) => requested(i, t)).filter(Boolean).length;
  const delay = lazy ? LAZY_LOAD : EAGER_LOAD;
  const shown = (i: number) => t >= delay && requested(i, t - delay);
  const firstView = t >= delay;

  return (
    <div className={s.root}>
      <div className={s.net}>
        <span>Images requested</span>
        <span className={s.count}>
          {sent} / {COUNT}
        </span>
      </div>
      <div className={s.window}>
        <div className={s.grid} style={{ transform: `translateY(${-scrollAt(t)}px)` }}>
          {Array.from({ length: COUNT }, (_, i) => (
            <div key={i} className={s.tile}>
              {shown(i) && (
                <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="xMidYMid slice" aria-hidden>
                  <circle cx={20 + (i % 5) * 12} cy="12" r="5" fill="var(--mark)" />
                  <path d="M0 40L30 16l20 16 18-11 32 19z" fill="var(--accent)" opacity="0.7" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className={`${s.caption} ${lazy ? s.good : s.bad}`} style={{ visibility: firstView ? 'visible' : 'hidden' }}>
        First view ready in {delay / 1000} s
      </div>
    </div>
  );
}

export const Before = () => <Demo lazy={false} />;
export const After = () => <Demo lazy />;
