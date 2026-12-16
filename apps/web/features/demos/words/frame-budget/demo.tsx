'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const STEP = 500; // one frame is shown every 500 ms
const LIMIT = 16.7;
const MAX = 32;
const OUT = 4600;
const BEFORE = [12, 26, 14, 30, 22, 28];
const AFTER = [9, 11, 8, 12, 10, 9];

function Demo({ fits }: { fits: boolean }) {
  const { t } = useLoop(LOOP);
  const work = fits ? AFTER : BEFORE;
  const shown = t < OUT ? Math.min(work.length, Math.floor(t / STEP)) : 0;
  const late = work.slice(0, shown).filter((w) => w > LIMIT).length;
  const done = t >= work.length * STEP && t < OUT;
  // A late frame is not drawn, so the square stays put until the next frame on time
  const lastOnTime = work.slice(0, shown).findLastIndex((w) => w <= LIMIT) + 1;
  const pos = fits ? Math.min(1, t / (work.length * STEP)) : lastOnTime / work.length;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span>Work per frame</span>
          <span className={s.limit}>Limit 16.7 ms</span>
        </div>
        <div className={s.chart}>
          <i className={s.line} style={{ bottom: `${(LIMIT / MAX) * 100}%` }} />
          {work.map((w, i) => (
            <span key={i} className={s.slot}>
              <i
                className={`${s.bar} ${w > LIMIT ? s.bad : s.good}`}
                style={{ height: `${(w / MAX) * 100}%`, transform: `scaleY(${i < shown ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
        <div className={s.track}>
          <i className={s.box} style={{ left: `calc(${pos} * (100% - 14px))` }} data-smooth={fits} />
        </div>
        <div className={`${s.result} ${fits ? s.goodText : s.badText}`} data-on={done}>
          {fits ? 'All frames on time' : `${late} frames late`}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo fits={false} />;
export const After = () => <Demo fits />;
