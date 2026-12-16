'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5400;
const SHOT = 400; // a bullet every 400 ms
const FLIGHT = 1000;
const GC = 1800; // Before: cleanup every 1.8 s
const W = 200;
const H = 40;

function Demo({ pooled }: { pooled: boolean }) {
  const { t } = useLoop(LOOP);
  const fired = Math.floor(t / SHOT) + 1;
  const pauses = pooled ? 0 : Math.floor(t / GC);
  const bullets = Array.from({ length: fired }, (_, k) => ({ k, age: t - k * SHOT })).filter((b) => b.age < FLIGHT);
  const mem = (at: number) => (pooled ? 14 : 14 + 22 * ((at % GC) / GC));
  const pts: string[] = [];
  for (let at = 0; at <= t; at += 50) {
    if (!pooled && at > 0 && at % GC < 50) pts.push(`${(at / LOOP) * W},${H - mem(at - 1)}`);
    pts.push(`${(at / LOOP) * W},${H - mem(at)}`);
  }

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.scene}>
          <i className={s.turret} />
          {bullets.map((b) => (
            <i key={b.k} className={s.bullet} style={{ left: `calc(24px + ${b.age / FLIGHT} * (100% - 32px))` }} />
          ))}
        </div>
        <div className={s.head}>
          <span>Memory</span>
          <span className={s.stats}>
            New objects <b className={pooled ? s.good : s.bad}>{pooled ? 0 : fired}</b>
            <span className={s.sep} />
            Pauses <b className={pooled ? s.good : s.bad}>{pauses}</b>
          </span>
        </div>
        <svg className={s.graph} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
          {!pooled &&
            Array.from({ length: pauses }, (_, i) => (
              <line key={i} x1={((i + 1) * GC / LOOP) * W} x2={((i + 1) * GC / LOOP) * W} y1="0" y2={H} className={s.spike} />
            ))}
          <polyline points={pts.join(' ')} className={`${s.mem} ${pooled ? s.memGood : s.memBad}`} />
        </svg>
      </div>
    </div>
  );
}

export const Before = () => <Demo pooled={false} />;
export const After = () => <Demo pooled />;
