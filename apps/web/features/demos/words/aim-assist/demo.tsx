'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const FADE = 4600;
const TARGET = { x: 150, y: 52 };
const RADIUS = 9;
const ZONE = 45; // the assist fades to zero at this distance
const PULL = 0.8;
const FIRE_AT = 2400; // the raw aim is 6 px before the target center here
const MOVE_FROM = 400;
const MOVE_MS = 3200;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Where the crosshair is. The hand moves in a straight line at TARGET.y + 11.
function crosshair(t: number, assist: boolean) {
  const x = 24 + 192 * clamp01((t - MOVE_FROM) / MOVE_MS);
  const y = TARGET.y + 11;
  if (!assist) return { x, y };
  const near = clamp01(1 - Math.hypot(x - TARGET.x, y - TARGET.y) / ZONE);
  const w = PULL * near * near * (3 - 2 * near);
  return { x: x + (TARGET.x - x) * w, y: y + (TARGET.y - y) * w };
}

function Demo({ assist }: { assist: boolean }) {
  const { t } = useLoop(LOOP);
  const c = crosshair(t, assist);
  const shot = crosshair(FIRE_AT, assist);
  const fired = t >= FIRE_AT;
  const hit = Math.hypot(shot.x - TARGET.x, shot.y - TARGET.y) <= RADIUS;

  return (
    <div className={s.root} data-snap={t < 120}>
      <div className={s.body} data-fade={t > FADE}>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 130" aria-hidden>
            {assist && <circle className={s.zone} cx={TARGET.x} cy={TARGET.y} r={ZONE} />}
            <circle className={s.target} data-hit={fired && hit} cx={TARGET.x} cy={TARGET.y} r={RADIUS} />
            <circle className={s.center} cx={TARGET.x} cy={TARGET.y} r="2" />
            <g className={s.mark} data-on={fired}>
              <circle cx={shot.x} cy={shot.y} r="2.5" />
            </g>
            <g className={s.move} style={{ transform: `translate(${c.x}px, ${c.y}px)` }}>
              <circle className={s.ring} r="7" />
              <path className={s.ring} d="M-11 0H-4M4 0H11M0 -11V-4M0 4V11" />
            </g>
          </svg>
          <div className={s.key} data-on={t >= FIRE_AT && t < FIRE_AT + 450}>Fire</div>
        </div>
        <div className={s.caption} data-show={fired} data-tone={hit ? 'good' : 'bad'}>
          {hit ? 'Shot hits the target' : 'Shot misses the target'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo assist={false} />;
export const After = () => <Demo assist />;
