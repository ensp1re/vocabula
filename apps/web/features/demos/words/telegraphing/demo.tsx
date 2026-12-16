'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const WARN = 1000; // After: flash and danger zone start
const HIT = WARN + 400; // the attack lands 400 ms later
const STEP = 1150; // After: the player reacts
const BACK = 3200;
const END = 3600;
const START_X = 110;
const SAFE_X = 36;

function Demo({ warned }: { warned: boolean }) {
  const { t } = useLoop(LOOP);
  const warning = warned && t >= WARN && t < HIT;
  const strike = t >= HIT && t < HIT + 250;
  const dodged = warned && t >= STEP && t < BACK;
  const hurt = !warned && t >= HIT && t < BACK;
  const blink = warning && Math.floor(t / 100) % 2 === 0;
  const px = dodged ? SAFE_X : hurt ? START_X - 18 : START_X;
  const caption = warned ? (t < HIT ? 'Danger zone, 400 ms' : 'Dodged') : 'Hit with no warning';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <svg className={s.svg} viewBox="0 0 256 162" aria-hidden>
          <line x1="-300" x2="600" y1="140" y2="140" stroke="var(--muted)" strokeWidth="1.5" />
          <g className={s.fade} opacity={warning ? 1 : 0}>
            <rect x="76" y="106" width="112" height="34" rx="3" fill="var(--bad)" fillOpacity="0.2" stroke="var(--bad)" strokeWidth="1.5" strokeDasharray="4 3" />
          </g>
          <rect className={s.fade} x="76" y="106" width="112" height="34" rx="3" fill="var(--bad)" opacity={strike ? 0.75 : 0} />
          <g className={`${s.mv} ${s.step}`} style={{ transform: `translate(${px}px, 0)` }}>
            <rect className={s.fill} x="0" y="118" width="22" height="22" rx="3" fill={hurt ? 'var(--bad)' : 'var(--accent)'} />
          </g>
          <g className={`${s.mv} ${s.lunge}`} style={{ transform: `translate(${strike ? -14 : 0}px, 0)` }}>
            <rect className={s.fill} x="196" y="112" width="28" height="28" rx="4" fill={blink ? 'var(--bad)' : 'var(--ink-2)'} />
            <circle cx="205" cy="124" r="2.5" fill="var(--bg)" />
            <circle cx="214" cy="124" r="2.5" fill="var(--bg)" />
          </g>
        </svg>
      </div>
      <div className={`${s.caption} ${warned && t < HIT ? '' : warned ? s.good : s.bad}`} data-on={warned ? t >= WARN && t < END : t >= HIT && t < END}>
        {caption}
      </div>
    </div>
  );
}

export const Before = () => <Demo warned={false} />;
export const After = () => <Demo warned />;
