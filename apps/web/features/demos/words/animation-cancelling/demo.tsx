'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const FADE = 4600;
const W = 240;
const GROUND = 94;
const HERO_X = 36;
const HERO_W = 20;
const HERO_H = 26;
const SWING_AT = 300;
const SWING_END = 500;
const RECOVERY_END = 2000; // the attack is over only here
const PRESS = 1000; // the player presses dodge
const HOP_MS = 800;
const HOP_H = 34;
const SLASH_AT = 1084; // the enemy slash leaves the enemy
const SLASH_SPEED = 0.25;
const SLASH_X = 168;
const HIT_AT = SLASH_AT + (SLASH_X - (HERO_X + HERO_W)) / SLASH_SPEED;
const TRACK = 2800;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const pct = (ms: number) => `${(ms / TRACK) * 100}%`;

function Demo({ cancel }: { cancel: boolean }) {
  const { t } = useLoop(LOOP);
  const dodgeAt = cancel ? PRESS : RECOVERY_END;
  const recoveryEnd = cancel ? PRESS : RECOVERY_END;
  const p = clamp01((t - dodgeAt) / HOP_MS);
  const h = HOP_H * 4 * p * (1 - p);
  const hit = !cancel && t >= HIT_AT && t < HIT_AT + 350;
  const slash = t >= SLASH_AT && !(!cancel && t >= HIT_AT);
  const swordOn = t >= SWING_AT && t < recoveryEnd;
  const angle = -70 + 120 * clamp01((t - SWING_AT) / 150);
  const enemyX = t >= 850 && t < SLASH_AT ? 6 : t >= SLASH_AT && t < 1300 ? -6 : 0;
  const seg = (start: number, end: number) => ({ left: pct(start), width: pct(clamp01((t - start) / (end - start)) * (end - start)) });

  return (
    <div className={s.root} data-snap={t < 120}>
      <div className={s.body} data-fade={t > FADE}>
        <div className={s.scene}>
          <svg className={s.svg} viewBox="0 0 240 110" aria-hidden>
            <rect className={s.ground} x="0" y={GROUND} width={W} height="16" />
            <line className={s.edge} x1="0" y1={GROUND} x2={W} y2={GROUND} />
            <g className={s.move} style={{ transform: `translateX(${enemyX}px)` }}>
              <rect className={s.enemy} x="190" y={GROUND - 30} width="22" height="30" rx="5" />
              <circle className={s.eye} cx="196" cy={GROUND - 21} r="2" />
            </g>
            <rect className={s.slash} x="0" y={GROUND - 8} width="24" height="6" rx="3" style={{ transform: `translateX(${slash ? SLASH_X - SLASH_SPEED * (t - SLASH_AT) : 300}px)`, transition: 'none' }} />
            <g className={s.move} style={{ transform: `translate(${hit ? -8 : 0}px, ${-h}px)` }}>
              <rect className={s.hero} data-hit={hit} x={HERO_X} y={GROUND - HERO_H} width={HERO_W} height={HERO_H} rx="5" />
              <circle className={s.eye} cx={HERO_X + HERO_W - 5} cy={GROUND - 18} r="2" />
              <g style={{ transform: `translate(${HERO_X + HERO_W}px, ${GROUND - 14}px)`, opacity: swordOn ? 1 : 0 }}>
                <line className={s.sword} x1="0" y1="0" x2="22" y2="0" style={{ transform: `rotate(${angle}deg)` }} />
              </g>
            </g>
          </svg>
          <div className={s.key} data-on={t >= PRESS && t < PRESS + 400}>Dodge</div>
        </div>
        <div className={s.track}>
          <i className={`${s.seg} ${s.swing}`} style={seg(SWING_AT, SWING_END)} />
          <i className={`${s.seg} ${s.recovery}`} style={seg(SWING_END, recoveryEnd)} />
          <i className={`${s.seg} ${s.dodge}`} style={seg(dodgeAt, dodgeAt + HOP_MS)} />
          <b className={s.press} style={{ left: pct(PRESS) }} data-on={t >= PRESS} />
        </div>
        <div className={s.legend}>
          <span><i className={s.swing} />Attack</span>
          <span><i className={s.recovery} />Recovery</span>
          <span><i className={s.dodge} />Dodge</span>
        </div>
        <div className={s.caption} data-show={cancel ? t >= PRESS : t >= HIT_AT} data-tone={cancel ? 'good' : 'bad'}>
          {cancel ? 'Dodge cancels the recovery' : 'Dodge waits, player is hit'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo cancel={false} />;
export const After = () => <Demo cancel />;
