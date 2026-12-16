'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const OUT = 5600;
const SCALE = 15; // demo ms per real ms
const MAX = 60;
// Both average 33 ms per frame
const BEFORE = [16, 50, 16, 50, 16, 50, 16, 50, 16, 50];
const AFTER = Array<number>(10).fill(33);

function Demo({ even }: { even: boolean }) {
  const { t } = useLoop(LOOP);
  const ms = even ? AFTER : BEFORE;
  const ends = ms.reduce<number[]>((a, m) => [...a, (a.at(-1) ?? 300) + m * SCALE], []);
  const shown = t < OUT ? ends.filter((e) => e <= t).length : 0;
  const pos = shown / ms.length;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span>Time per frame</span>
          <span className={s.limit}>Average 33 ms</span>
        </div>
        <div className={s.chart}>
          <i className={s.line} style={{ bottom: `${(33 / MAX) * 100}%` }} />
          {ms.map((m, i) => (
            <span key={i} className={s.slot}>
              <i
                className={`${s.bar} ${even ? s.good : m > 33 ? s.bad : s.mid}`}
                style={{ height: `${(m / MAX) * 100}%`, transform: `scaleY(${i < shown ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
        <div className={s.track}>
          <i
            className={s.box}
            style={{ left: `calc(${pos} * (100% - 14px))`, transitionDuration: even ? `${33 * SCALE}ms` : '0.08s' }}
          />
        </div>
        <div className={`${s.result} ${even ? s.goodText : s.badText}`} data-on={shown > 3 && t < OUT}>
          {even ? 'Even gaps: smooth' : 'Uneven gaps: rough'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo even={false} />;
export const After = () => <Demo even />;
