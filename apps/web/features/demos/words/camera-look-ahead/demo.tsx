'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const FADE = 5500;
const W = 240;
const GROUND = 112;
const HERO = 20;
const SPEED = 0.09; // world px per ms
const RUN_AT = 200;
const OBSTACLE = 330; // world x of the obstacle
const JUMP_PX = 280; // the player jumps at this world x
const JUMP_MS = 900;
const JUMP_H = 40;
const CENTER = (W - HERO) / 2;
const LEAD = 60;
const TICKS = Array.from({ length: 28 }, (_, i) => (i - 5) * 30);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - (1 - v) ** 2;

function Demo({ ahead }: { ahead: boolean }) {
  const { t } = useLoop(LOOP);
  const px = Math.max(0, t - RUN_AT) * SPEED;
  const jumpAt = RUN_AT + JUMP_PX / SPEED;
  const p = clamp01((t - jumpAt) / JUMP_MS);
  const h = JUMP_H * 4 * p * (1 - p);
  const heroX = ahead ? CENTER - LEAD * ease(clamp01((t - 200) / 600)) : CENTER;
  const cam = px - heroX;
  const seen = OBSTACLE - cam < W;
  const front = heroX + HERO;

  return (
    <div className={s.root} data-snap={t < 120}>
      <div className={s.body} data-fade={t > FADE}>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 130" aria-hidden>
            <rect className={`${s.view} ${s.move}`} x="0" y="0" width={W} height={GROUND} style={{ transform: `translateX(${front}px)` }} />
            <text className={s.label} x={W - 6} y="16" textAnchor="end">View ahead</text>
            <g className={s.move} style={{ transform: `translateX(${-cam}px)` }}>
              <rect className={s.ground} x="-400" y={GROUND} width="1400" height="18" />
              <line className={s.edge} x1="-400" y1={GROUND} x2="1000" y2={GROUND} />
              {TICKS.map((x) => (
                <rect key={x} className={s.tick} x={x} y={GROUND + 5} width="3" height="6" />
              ))}
              <path className={s.spike} d={`M${OBSTACLE} ${GROUND}l9 -16l9 16z`} />
            </g>
            <g className={s.move} style={{ transform: `translate(${heroX}px, ${-h}px)` }}>
              <rect className={s.hero} x="0" y={GROUND - 26} width={HERO} height="26" rx="5" />
              <circle className={s.eye} cx={HERO - 5} cy={GROUND - 18} r="2" />
            </g>
          </svg>
        </div>
        <div className={s.caption} data-show={seen} data-tone={ahead ? 'good' : 'bad'}>
          {ahead ? 'Obstacle seen early' : 'Obstacle appears late'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo ahead={false} />;
export const After = () => <Demo ahead />;
