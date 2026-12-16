'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const OPEN = 400; // first click
const CLICK = 900; // second click, halfway through the 1 s opening
const FULL = OPEN + 1000; // the opening ends here

function Demo({ interruptible }: { interruptible: boolean }) {
  const { t } = useLoop(LOOP);
  const asked = t >= OPEN && t < CLICK; // what the user wants
  // Before ignores the second click until the opening is done
  const open = interruptible ? asked : t >= OPEN && t < FULL;
  const pressed = (t >= OPEN && t < OPEN + 120) || (t >= CLICK && t < CLICK + 120);

  return (
    <div className={s.root}>
      <div className={`${s.frame} ${open ? s.open : ''}`}>
        <div className={s.page}>
          <i />
          <i />
          <i />
        </div>
        <div className={s.scrim} />
        <div className={s.drawer}>
          <b />
          <i />
          <i />
          <i />
        </div>
        <button type="button" tabIndex={-1} className={`${s.btn} ${pressed ? s.press : ''}`}>
          {asked ? 'Close' : 'Open'}
        </button>
        <svg className={s.cursor} data-in={t >= 150 && t < FULL + 400} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.cap} ${interruptible ? s.good : s.bad}`}>
        {interruptible ? 'Reverses from where it is' : 'Ignores the click, then closes'}
      </div>
    </div>
  );
}

export const Before = () => <Demo interruptible={false} />;
export const After = () => <Demo interruptible />;
