'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const OPEN = 600;
const RESET = 3600;

function Demo({ eased }: { eased: boolean }) {
  const { t } = useLoop(LOOP);
  const open = t >= OPEN && t < RESET;
  const on = open ? s.open : '';

  return (
    <div className={`${s.root} ${eased ? s.eased : s.linear}`}>
      <div className={s.row}>
        <div className={s.screen}>
          <div className={s.page}>
            <i />
            <i />
            <i />
          </div>
          <div className={`${s.panel} ${on}`}>
            <b />
            <i />
            <i />
          </div>
        </div>
        <div className={s.graph}>
          <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
            <path d="M4 4V60H60" fill="none" stroke="var(--line)" strokeWidth="1" />
            <path
              d={eased ? 'M4 60C16.32 4 24.16 4 60 4' : 'M4 60L60 4'}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className={`${s.dotX} ${on}`}>
            <span className={s.dotY} />
          </span>
        </div>
      </div>
      <div className={`${s.cap} ${eased ? s.good : s.bad}`}>{eased ? 'Fast start, soft stop' : 'One steady speed'}</div>
    </div>
  );
}

export const Before = () => <Demo eased={false} />;
export const After = () => <Demo eased />;
