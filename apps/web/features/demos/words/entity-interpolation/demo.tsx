'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const GAP = 400; // 10 updates per second, slowed 4x
const POINTS = Array.from({ length: 9 }, (_, i) => ({ x: 8 + i * 10.5, y: 50 + 22 * Math.sin(i * 0.95) }));
const LINE = POINTS.map((p) => `${p.x},${p.y}`).join(' ');
const last = POINTS.length - 1;

function Demo({ smooth }: { smooth: boolean }) {
  const { t, n } = useLoop(LOOP);
  const got = Math.min(last, Math.floor(t / GAP)); // newest update that has arrived
  let pos = POINTS[got];
  if (smooth) {
    const back = Math.max(0, t - GAP); // draw one update in the past
    const i = Math.min(last, Math.floor(back / GAP));
    const a = POINTS[i];
    const b = POINTS[Math.min(last, i + 1)];
    const f = Math.min(1, (back - i * GAP) / GAP);
    pos = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
  }

  return (
    <div className={s.root}>
      <div className={`${s.card} ${s.field}`}>
        <span className={s.note}>10 updates/s, slow motion</span>
        <svg className={s.path} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <polyline points={LINE} fill="none" stroke="var(--line-strong)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {POINTS.map((p, i) => (
          <span key={`${n}-${i}`} className={`${s.update} ${i === got ? s.latest : ''}`} style={{ left: `${p.x}%`, top: `${p.y}%`, opacity: i <= got ? 1 : 0 }} />
        ))}
        <span className={`${s.player} ${smooth ? s.glide : ''}`} style={{ left: `${pos.x}%`, top: `${pos.y}%` }} />
      </div>
      <div className={s.read}>
        <span>{smooth ? 'Drawn 100 ms behind' : 'Drawn as they arrive'}</span>
        <span className={`${s.tag} ${smooth ? s.good : s.bad}`}>{smooth ? 'Smooth' : 'Jumps'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo smooth={false} />;
export const After = () => <Demo smooth />;
