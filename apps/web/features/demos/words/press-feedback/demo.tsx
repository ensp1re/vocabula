'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4000;
const AIM = 300;
const DOWN = 1300;
const UP = 2700;

function Demo({ feedback }: { feedback: boolean }) {
  const { t } = useLoop(LOOP);
  const pressed = t >= DOWN && t < UP;

  return (
    <div className={`${s.root} ${feedback ? s.smooth : ''} ${pressed ? s.pressed : ''}`}>
      <div className={s.stage}>
        <button type="button" tabIndex={-1} className={s.btn}>
          Save changes
        </button>
        <svg className={s.cursor} data-in={t >= AIM && t < UP + 400} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={s.status}>{pressed ? 'Mouse down' : 'Mouse up'}</div>
      <div className={`${s.cap} ${feedback ? s.good : s.bad}`}>{feedback ? 'Scales to 0.97, 12% darker' : 'No change while pressed'}</div>
    </div>
  );
}

export const Before = () => <Demo feedback={false} />;
export const After = () => <Demo feedback />;
