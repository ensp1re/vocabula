'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const SHOW = 1800; // the mesh lines appear
const OUT = 5500;
const HEIGHTS = [64, 54, 45, 38, 32, 27]; // near to far
const TRIS = [5000, 1000, 200];
// Mesh lines for each detail level: full, medium, low
const MESH = [
  'M30 4V56M18 30H42M12 43H48M24 17H36M20 30L30 56M40 30L30 56M18 30L30 4M42 30L30 4M12 43L30 30M48 43L30 30M6 56L30 43M54 56L30 43',
  'M30 4V56M12 43H48M18 30H42',
  '',
];

function Demo({ lod }: { lod: boolean }) {
  const { t } = useLoop(LOOP);
  const mesh = t >= SHOW && t < OUT;
  const levels = HEIGHTS.map((_, i) => (lod ? Math.floor(i / 2) : 0));
  const total = levels.reduce((sum, l) => sum + TRIS[l], 0);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.scene}>
          {HEIGHTS.map((h, i) => (
            <svg key={i} className={s.tree} viewBox="0 0 60 80" style={{ height: h, width: h * 0.75 }} aria-hidden>
              <rect x="26" y="56" width="8" height="22" className={s.trunk} />
              <path d="M30 4L54 56H6z" className={s.crown} />
              <path d={MESH[levels[i]]} className={s.mesh} data-on={mesh} />
            </svg>
          ))}
          <i className={s.ground} />
        </div>
        <div className={s.foot}>
          <span className={s.label}>Triangles</span>
          <span className={`${s.count} ${lod ? s.good : s.bad}`} data-on={mesh}>{total.toLocaleString('en-US')}</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo lod={false} />;
export const After = () => <Demo lod />;
