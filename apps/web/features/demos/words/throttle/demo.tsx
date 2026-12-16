'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const RESET = 4400;
const DRAG_START = 600;
const DRAG_END = 2600;
const FRAME = 1000 / 60; // a drag fires about 60 events per second
const GAP = 200; // throttle: one save per 200 ms

function Demo({ throttled }: { throttled: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const drag = Math.min(Math.max(t - DRAG_START, 0), DRAG_END - DRAG_START);
  const pos = live ? drag / (DRAG_END - DRAG_START) : 0;
  const step = throttled ? GAP : FRAME;
  const saves = live && t >= DRAG_START ? Math.floor(drag / step) + 1 : 0;
  // each save sits where the thumb was when it was sent
  const ticks = Array.from({ length: saves }, (_, i) => (i * step) / (DRAG_END - DRAG_START));

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.top}>
          <span className={s.label}>Brightness</span>
          <span className={s.value}>{Math.round(10 + pos * 80)}%</span>
        </div>
        <div className={s.slider}>
          <div className={s.ticks}>
            {ticks.map((p, i) => (
              <i key={i} className={s.tick} style={{ left: `${Math.min(p, 1) * 100}%` }} />
            ))}
          </div>
          <div className={s.track}>
            <div className={s.fill} style={{ width: `${pos * 100}%` }} />
            <div className={s.thumb} style={{ left: `${pos * 100}%` }} />
          </div>
        </div>
        <div className={s.stat}>
          <span className={s.count}>{saves}</span>
          <span className={s.unit}>saves sent</span>
        </div>
      </div>
      <div className={`${s.caption} ${throttled ? s.good : s.bad}`}>
        {throttled ? 'At most 1 save every 200 ms' : 'About 60 saves per second'}
      </div>
    </div>
  );
}

export const Before = () => <Demo throttled={false} />;
export const After = () => <Demo throttled />;
