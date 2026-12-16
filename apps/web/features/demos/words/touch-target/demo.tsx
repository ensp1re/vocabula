'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const MOVE = 600;
const TAP = 1300;
const FADE = 2600;

function Demo({ big }: { big: boolean }) {
  const { t } = useLoop(LOOP);
  const near = t >= MOVE && t < FADE;
  const press = t >= TAP && t < TAP + 200;
  const hit = big && t >= TAP;

  return (
    <div className={s.root}>
      <div className={s.phone}>
        <div className={s.head}>
          <span className={s.title}>Photo</span>
          <span className={s.target}>
            {big && <span className={s.hitArea} />}
            <span className={`${s.icon} ${hit ? s.hit : ''}`}>
              <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <span className={`${s.finger} ${near ? s.near : ''} ${press ? s.press : ''}`} />
          </span>
        </div>
        <div className={`${s.body} ${hit ? s.closed : ''}`}>
          <span className={s.line} />
          <span className={s.line} />
          <span className={s.line} />
        </div>
      </div>
      <div className={s.size}>{big ? '20 px icon, 44 px hit area' : '20 px icon, 20 px hit area'}</div>
      <div className={`${s.result} ${t >= TAP + 200 && t < LOOP - 500 ? s.show : ''} ${big ? s.good : s.bad}`}>
        {big ? 'Tap hit. Closed.' : 'Tap missed.'}
      </div>
    </div>
  );
}

export const Before = () => <Demo big={false} />;
export const After = () => <Demo big />;
