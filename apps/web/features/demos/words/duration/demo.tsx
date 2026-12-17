'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const AIM = 300; // the cursor moves to the button
const OPEN = 1100;
const RESET = 3800;
const ITEMS = ['Newest', 'Oldest', 'Name'];

function Demo({ quick }: { quick: boolean }) {
  const { t } = useLoop(LOOP);
  const open = t >= OPEN && t < RESET;
  const pressed = t >= OPEN && t < OPEN + 120;

  return (
    <div className={`${s.root} ${quick ? s.quick : s.slow} ${open ? s.open : ''}`}>
      <div className={s.frame}>
        <button type="button" tabIndex={-1} className={`${s.btn} ${pressed ? s.press : ''}`}>
          Sort by
        </button>
        <div className={s.page}>
          <i />
          <i />
          <i />
        </div>
        <div className={s.menu}>
          {ITEMS.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <svg className={s.cursor} data-in={t >= AIM && t < RESET} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={s.ruler}>
        <div className={s.track}>
          <span className={s.band} />
          <span className={s.fill} />
        </div>
        <div className={s.ticks}>
          <span>0</span>
          <span>1 s</span>
        </div>
      </div>
      <div className={`${s.cap} ${quick ? s.good : s.bad}`}>{quick ? '200 ms, feels quick' : '800 ms, feels slow'}</div>
    </div>
  );
}

export const Before = () => <Demo quick={false} />;
export const After = () => <Demo quick />;
