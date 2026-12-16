'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const CONE = 1000; // the view cone appears
const CULL = 2400; // After: objects outside are skipped
const OUT = 5500;
const CAM = { x: 100, y: 100 };
const TAN = 0.532; // half angle of 28 degrees
const FAR = 80;
const POINTS: [number, number][] = [
  [100, 84], [92, 70], [108, 62], [86, 50], [104, 44], [120, 36], [80, 28], [98, 24], [110, 76],
  [20, 20], [40, 40], [60, 15], [30, 70], [15, 95], [50, 90], [70, 95], [60, 75], [140, 15], [160, 30],
  [180, 20], [150, 60], [175, 75], [130, 90], [145, 45], [190, 100], [120, 110], [100, 120], [80, 115],
  [60, 122], [40, 110], [150, 115], [170, 120], [20, 120], [10, 60], [190, 55], [125, 60], [72, 58],
  [55, 48], [165, 50], [140, 30],
];
const inside = ([x, y]: [number, number]) => {
  const d = CAM.y - y;
  return d > 0 && d <= FAR && Math.abs(x - CAM.x) < TAN * d;
};
const VISIBLE = POINTS.filter(inside).length;
const SPREAD = TAN * FAR;

function Demo({ cull }: { cull: boolean }) {
  const { t } = useLoop(LOOP);
  const cone = t >= CONE && t < OUT;
  const culled = cull && cone && t >= CULL;
  const drawn = culled ? VISIBLE : POINTS.length;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.map} viewBox="0 8 200 118" aria-hidden>
          <polygon
            className={s.cone}
            data-on={cone}
            points={`${CAM.x},${CAM.y} ${CAM.x - SPREAD},${CAM.y - FAR} ${CAM.x + SPREAD},${CAM.y - FAR}`}
          />
          {POINTS.map((p, i) => {
            const on = cone && inside(p);
            const skipped = culled && !inside(p);
            return (
              <circle
                key={i}
                cx={p[0]}
                cy={p[1]}
                r="3.5"
                className={`${s.dot} ${on ? s.in : ''}`}
                data-skipped={skipped}
              />
            );
          })}
          <rect x={CAM.x - 5} y={CAM.y - 4} width="10" height="8" rx="2" className={s.cam} />
        </svg>
        <div className={s.foot}>
          <span className={s.label}>Draw count</span>
          <span className={`${s.count} ${culled ? s.good : s.bad}`}>{drawn}</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo cull={false} />;
export const After = () => <Demo cull />;
