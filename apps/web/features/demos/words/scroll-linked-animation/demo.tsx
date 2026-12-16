'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const START = 500;
const END = 3900;
const MAX = 220; // px the article scrolls
const SHRINK = 20; // px of scrolling before the header shrinks
const WIDTHS = [70, 100, 92, 100, 64, 100, 55, 100, 96, 100, 80, 100, 45, 100, 90, 100, 100, 72, 62, 100, 94, 50];
const HEADINGS = [0, 6, 12, 18];

function Demo({ linked }: { linked: boolean }) {
  const { t } = useLoop(LOOP);
  const p = Math.min(1, Math.max(0, (t - START) / (END - START)));

  return (
    <div className={`${s.root} ${linked ? s.linked : ''}`}>
      <div className={s.frame}>
        <div className={s.content} style={{ transform: `translateY(${-p * MAX}px)` }}>
          {WIDTHS.map((w, i) => (
            <i key={i} className={HEADINGS.includes(i) ? s.h : ''} style={{ width: `${HEADINGS.includes(i) ? 55 : w}%` }} />
          ))}
        </div>
        <div className={`${s.head} ${linked && p * MAX > SHRINK ? s.small : ''}`}>
          <span>Why springs feel better</span>
        </div>
        {linked && <div className={s.bar} style={{ transform: `scaleX(${p})` }} />}
      </div>
      <div className={`${s.cap} ${linked ? s.good : s.bad}`}>{linked ? 'Bar and header follow the scroll' : 'No sign of progress'}</div>
    </div>
  );
}

export const Before = () => <Demo linked={false} />;
export const After = () => <Demo linked />;
