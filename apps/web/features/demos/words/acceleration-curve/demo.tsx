'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const FADE = 4600;
const HOLD_FROM = 500;
const HOLD_TO = 2900;
const SPEED = 0.08; // px per ms at full speed
const RAMP = 150;
const SLIDE = 300;
const HERO = 20;
const X0 = 8;
const WINDOW = 4400; // time shown on the graph
const GX = 22;
const GW = 210;
const GTOP = 12;
const GBOTTOM = 62;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Speed from 0 to 1 at time ms. Before jumps between 0 and 1. After eases along a curve.
function speed(ms: number, smooth: boolean) {
  if (!smooth) return ms >= HOLD_FROM && ms < HOLD_TO ? 1 : 0;
  if (ms < HOLD_TO) return 1 - (1 - clamp01((ms - HOLD_FROM) / RAMP)) ** 2;
  return (1 - clamp01((ms - HOLD_TO) / SLIDE)) ** 2;
}

const gx = (ms: number) => GX + (ms / WINDOW) * GW;
const gy = (v: number) => GBOTTOM - v * (GBOTTOM - GTOP);

function Demo({ smooth }: { smooth: boolean }) {
  const { t } = useLoop(LOOP);
  let dist = 0;
  let path = '';
  for (let ms = 0; ms <= Math.min(t, WINDOW); ms += 10) {
    const v = speed(ms, smooth);
    dist += v * SPEED * 10;
    path += `${ms ? 'L' : 'M'}${gx(ms).toFixed(1)} ${gy(v).toFixed(1)}`;
  }
  const now = Math.min(t, WINDOW);
  const v = speed(now, smooth);

  return (
    <div className={s.root} data-snap={t < 120}>
      <div className={s.body} data-fade={t > FADE}>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 60" aria-hidden>
            <rect className={s.ground} x="0" y="50" width="240" height="10" />
            <line className={s.edge} x1="0" y1="50" x2="240" y2="50" />
            <g className={s.move} style={{ transform: `translateX(${X0 + dist}px)` }}>
              <rect className={s.hero} x="0" y="30" width={HERO} height={HERO} rx="5" />
              <circle className={s.eye} cx={HERO - 5} cy="38" r="2" />
            </g>
          </svg>
        </div>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 74" aria-hidden>
            <path className={s.axis} d={`M${GX} ${GTOP - 4}V${GBOTTOM}H${GX + GW}`} />
            <text className={s.label} x={GX + 4} y="10">Speed</text>
            <text className={s.label} x={GX + GW} y="72" textAnchor="end">Time</text>
            <path className={s.curve} d={path} />
            <circle className={s.dot} r="3.5" style={{ transform: `translate(${gx(now)}px, ${gy(v)}px)` }} />
            <text className={s.label} x={gx(HOLD_FROM + RAMP) + 8} y="30" data-on={t > HOLD_FROM + RAMP}>
              {smooth ? 'Full speed in 150 ms' : 'Full speed in 0 ms'}
            </text>
          </svg>
        </div>
        <div className={s.caption} data-show={t > HOLD_FROM + RAMP} data-tone={smooth ? 'good' : 'bad'}>
          {smooth ? 'Eases in, slides to a stop' : 'Instant start and stop'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo smooth={false} />;
export const After = () => <Demo smooth />;
