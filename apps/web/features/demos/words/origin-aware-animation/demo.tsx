'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const AIM = 300; // the cursor moves to the button
const OPEN = 1100;
const CLOSE = 3600;
const ITEMS = ['Copy link', 'Email', 'Embed'];

function Demo({ aware }: { aware: boolean }) {
  const { t } = useLoop(LOOP);
  const open = t >= OPEN && t < CLOSE;
  const pressed = t >= OPEN && t < OPEN + 120;

  return (
    <div className={`${s.root} ${aware ? s.aware : ''}`}>
      <div className={`${s.frame} ${open ? s.open : ''}`}>
        <div className={s.bar}>
          <b />
          <span className={`${s.btn} ${pressed ? s.press : ''}`}>Share</span>
        </div>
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
        <svg className={s.cursor} data-in={t >= AIM && t < CLOSE} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.cap} ${aware ? s.good : s.bad}`}>{aware ? 'Grows from the button' : 'Grows from its own center'}</div>
    </div>
  );
}

export const Before = () => <Demo aware={false} />;
export const After = () => <Demo aware />;
