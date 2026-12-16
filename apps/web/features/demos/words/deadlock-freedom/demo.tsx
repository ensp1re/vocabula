'use client';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

type Edge = { w: 1 | 2; l: 'A' | 'B'; kind: (t: number) => 'hold' | 'wait' | null };
const LOOP = 6000;
const win = (t: number, a: number, b = Infinity) => t >= a && t < b;

// Before: each worker takes a different lock first. After: both ask for A first.
const BEFORE: Edge[] = [
  { w: 1, l: 'A', kind: (t) => (win(t, 1000) ? 'hold' : null) },
  { w: 2, l: 'B', kind: (t) => (win(t, 1000) ? 'hold' : null) },
  { w: 1, l: 'B', kind: (t) => (win(t, 2000) ? 'wait' : null) },
  { w: 2, l: 'A', kind: (t) => (win(t, 2000) ? 'wait' : null) },
];
const AFTER: Edge[] = [
  { w: 1, l: 'A', kind: (t) => (win(t, 1000, 3200) ? 'hold' : null) },
  { w: 1, l: 'B', kind: (t) => (win(t, 2000, 3200) ? 'hold' : null) },
  { w: 2, l: 'A', kind: (t) => (win(t, 1000, 3200) ? 'wait' : win(t, 3200, 4600) ? 'hold' : null) },
  { w: 2, l: 'B', kind: (t) => (win(t, 3800, 4600) ? 'hold' : null) },
];

const POS = { 1: { x: 20, y: 110 }, 2: { x: 300, y: 110 }, A: { x: 160, y: 24 }, B: { x: 160, y: 232 } };
// Line from the worker's inner edge to the lock's near edge.
const ends = (w: 1 | 2, l: 'A' | 'B') => ({
  x1: w === 1 ? 100 : 300,
  y1: l === 'A' ? 122 : 158,
  x2: w === 1 ? 160 : 240,
  y2: l === 'A' ? 46 : 254,
});

function Scene({ ordered }: { ordered: boolean }) {
  const { t } = useLoop(LOOP);
  const edges = (ordered ? AFTER : BEFORE).map((e) => ({ ...e, k: e.kind(t) }));
  const stuck = !ordered && t >= 2600;
  const done = (w: 1 | 2) => ordered && t >= (w === 1 ? 3200 : 4600);
  const status = (w: 1 | 2) => {
    const mine = edges.filter((e) => e.w === w && e.k);
    const wait = mine.find((e) => e.k === 'wait');
    if (done(w)) return 'done ✓';
    if (stuck) return 'stuck';
    if (wait) return `wants ${wait.l}`;
    const held = mine.filter((e) => e.k === 'hold').map((e) => e.l).join('+');
    return held ? `has ${held}` : 'idle';
  };
  const cls = (w: 1 | 2) => `${s.worker} ${stuck ? s.bad : done(w) ? s.good : ''}`;
  const allDone = done(1) && done(2);

  return (
    <div className={s.root}>
      <svg viewBox="0 0 400 300" className={s.svg} aria-hidden>
        <defs>
          {(['hold', 'wait', 'bad'] as const).map((c) => (
            <marker key={c} id={`ah-${c}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0L10 5L0 10z" className={s[`arrow_${c}`]} />
            </marker>
          ))}
        </defs>
        {edges.map((e) => {
          if (!e.k) return null;
          const { x1, y1, x2, y2 } = ends(e.w, e.l);
          const c = stuck && e.k === 'wait' ? 'bad' : e.k;
          // hold arrows point from the lock to the worker, wait arrows from the worker to the lock
          const [a, b] = e.k === 'hold' ? [[x2, y2], [x1, y1]] : [[x1, y1], [x2, y2]];
          return (
            <line key={`${e.w}${e.l}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className={`${s.edge} ${s[c]}`} markerEnd={`url(#ah-${c})`} />
          );
        })}
        {(['A', 'B'] as const).map((l) => (
          <g key={l}>
            <rect x={POS[l].x} y={POS[l].y} width="80" height="44" rx="8" className={s.lock} />
            <text x={POS[l].x + 40} y={POS[l].y + 28} textAnchor="middle" className={s.lockText}>Lock {l}</text>
          </g>
        ))}
        {([1, 2] as const).map((w) => (
          <g key={w} className={cls(w)}>
            <rect x={POS[w].x} y={POS[w].y} width="80" height="60" rx="8" />
            <text x={POS[w].x + 40} y={POS[w].y + 26} textAnchor="middle" className={s.wName}>W{w}</text>
            <text x={POS[w].x + 40} y={POS[w].y + 47} textAnchor="middle" className={s.wState}>{status(w)}</text>
          </g>
        ))}
        <text x="200" y="146" textAnchor="middle" className={`${s.banner} ${stuck ? s.bad : allDone ? s.good : ''}`}>
          {stuck ? 'STUCK' : allDone ? 'DONE' : ''}
        </text>
      </svg>
    </div>
  );
}

export const Before = () => <Scene ordered={false} />;
export const After = () => <Scene ordered />;
