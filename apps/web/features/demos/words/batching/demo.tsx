'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const START = 600;
const OUT = 5000;
const SPRITES = 100;
const SWEEP = 2000; // Before: one draw call at a time
const DONE = START + SWEEP;

function Demo({ batched }: { batched: boolean }) {
  const { t } = useLoop(LOOP);
  const active = t >= START && t < OUT;
  const lit = !active ? 0 : batched ? SPRITES : Math.min(SPRITES, Math.floor(((t - START) / SWEEP) * SPRITES));
  const calls = !active ? 0 : batched ? 1 : lit;
  const timed = t >= DONE + 300 && t < OUT;
  const ms = batched ? 4 : 28;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.grid}>
          {Array.from({ length: SPRITES }, (_, i) => (
            <i key={i} className={s.sprite} data-on={i < lit} />
          ))}
        </div>
        <div className={s.side}>
          <div className={s.stat}>
            <span className={s.label}>Draw calls</span>
            <span className={`${s.value} ${calls > 0 && (batched || calls >= SPRITES) ? (batched ? s.good : s.bad) : ''}`}>{calls}</span>
          </div>
          <div className={s.stat}>
            <span className={s.label}>Frame time</span>
            <span className={`${s.value} ${timed ? (batched ? s.good : s.bad) : ''}`}>{timed ? `${ms} ms` : '-'}</span>
            <span className={s.meter}>
              <i className={batched ? s.fillGood : s.fillBad} style={{ width: timed ? `${(ms / 33) * 100}%` : 0 }} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo batched={false} />;
export const After = () => <Demo batched />;
