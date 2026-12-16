'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const FADE = 5500;
const W = 240;
const GROUND = 112;
const HERO = 20;
const DASHES = [700, 1700, 2700, 3700];
const DASH_PX = 48;
const DASH_MS = 160;
const TAU = 180; // the camera covers about 63% of the gap every 180 ms
const STEP = 10;
const POSTS = Array.from({ length: 21 }, (_, i) => (i - 6) * 40);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - (1 - v) ** 2;
const hero = (t: number) => DASHES.reduce((sum, at) => sum + DASH_PX * ease(clamp01((t - at) / DASH_MS)), 0);

function camera(t: number) {
  let cam = 0;
  for (let ms = 0; ms <= t; ms += STEP) cam += (hero(ms) - cam) * (1 - Math.exp(-STEP / TAU));
  return cam;
}

function Demo({ damped }: { damped: boolean }) {
  const { t } = useLoop(LOOP);
  const px = hero(t);
  const cam = damped ? camera(t) : px;

  return (
    <div className={s.root} data-snap={t < 120}>
      <div className={s.body} data-fade={t > FADE}>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 130" aria-hidden>
            <line className={s.guide} x1={W / 2} y1="22" x2={W / 2} y2={GROUND} />
            <text className={s.label} x={W / 2} y="16" textAnchor="middle">Camera</text>
            <g className={s.move} style={{ transform: `translateX(${W / 2 - cam}px)` }}>
              <rect className={s.ground} x="-400" y={GROUND} width="1400" height="18" />
              <line className={s.edge} x1="-400" y1={GROUND} x2="1000" y2={GROUND} />
              {POSTS.map((x, i) => (
                <rect key={x} className={s.post} x={x} y={GROUND - 20 - (i % 3) * 8} width="6" height={20 + (i % 3) * 8} rx="2" />
              ))}
              <g style={{ transform: `translateX(${px - HERO / 2}px)` }} className={s.move}>
                <rect className={s.hero} x="0" y={GROUND - 26} width={HERO} height="26" rx="5" />
                <circle className={s.eye} cx={HERO - 5} cy={GROUND - 18} r="2" />
              </g>
            </g>
          </svg>
        </div>
        <div className={s.caption} data-show={t > DASHES[0]} data-tone={damped ? 'good' : 'bad'}>
          {damped ? 'Camera follows and settles' : 'Camera snaps, view jerks'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo damped={false} />;
export const After = () => <Demo damped />;
