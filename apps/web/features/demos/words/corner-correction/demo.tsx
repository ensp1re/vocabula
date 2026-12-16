'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const FADE = 4600;
const W = 240;
const GROUND = 124;
const SIZE = 22;
const CEIL = 44; // y of the ceiling bottom
const CORNER = 120; // x of the ceiling corner
const OVERLAP = 6; // how far the head sticks under the corner
const X0 = CORNER - SIZE + OVERLAP;
const APEX = 76;
const BONK_H = 58; // height where the head meets the ceiling
const JUMP_AT = 600;
const JUMP_MS = 1800;
const P_BONK = (1 - Math.sqrt(1 - BONK_H / APEX)) / 2;
const BONK_AT = JUMP_AT + P_BONK * JUMP_MS;
const NUDGE_AT = BONK_AT - 120;
const NUDGE_MS = 100;
const FALL_MS = 600;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function pose(t: number, fix: boolean) {
  const p = clamp01((t - JUMP_AT) / JUMP_MS);
  const arc = APEX * 4 * p * (1 - p);
  if (fix) return { x: X0 - OVERLAP * clamp01((t - NUDGE_AT) / NUDGE_MS), h: arc };
  const f = clamp01((t - BONK_AT) / FALL_MS);
  return { x: X0, h: t < BONK_AT ? arc : BONK_H * (1 - f * f) };
}

function Demo({ fix }: { fix: boolean }) {
  const { t } = useLoop(LOOP);
  const { x, h } = pose(t, fix);
  const bonk = !fix && t >= BONK_AT && t < BONK_AT + 450;
  const shown = fix ? t >= NUDGE_AT + NUDGE_MS : t >= BONK_AT;

  return (
    <div className={s.root} data-snap={t < 120}>
      <div className={s.body} data-fade={t > FADE}>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 140" aria-hidden>
            <rect className={s.ground} x="0" y={GROUND} width={W} height="16" />
            <line className={s.edge} x1="0" y1={GROUND} x2={W} y2={GROUND} />
            <rect className={s.solid} x={CORNER} y="0" width={W - CORNER} height={CEIL} />
            <path className={s.edge} d={`M${CORNER} 0V${CEIL}H${W}`} />
            <rect className={s.clash} x={CORNER} y={CEIL} width={OVERLAP} height="5" data-on={bonk} />
            <g className={s.move} style={{ transform: `translate(${x}px, ${-h}px)` }}>
              <rect className={s.hero} x="0" y={GROUND - SIZE} width={SIZE} height={SIZE} rx="5" />
              <circle className={s.eye} cx={SIZE - 6} cy={GROUND - SIZE + 8} r="2" />
            </g>
          </svg>
        </div>
        <div className={s.caption} data-show={shown} data-tone={fix ? 'good' : 'bad'}>
          {fix ? 'Nudged 6 px, passes the corner' : 'Bonks the corner, falls back'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo fix={false} />;
export const After = () => <Demo fix />;
