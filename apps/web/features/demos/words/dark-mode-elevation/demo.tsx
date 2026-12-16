'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const OPEN = 800;
const CLOSE = 4800;
const NOTE = 1300;

function Demo({ lighter }: { lighter: boolean }) {
  const { t } = useLoop(LOOP);
  const open = t >= OPEN && t < CLOSE;
  const note = t >= NOTE && t < CLOSE;

  return (
    <div className={s.root} data-scheme="dark">
      <div className={s.page}>
        <div className={s.card}>
          <div className={s.head}>
            <span className={s.title}>Project Atlas</span>
            <span className={`${s.dots} ${open ? s.active : ''}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            </span>
          </div>
          <div className={s.bars}>
            <span className={s.bar} style={{ width: '80%' }} />
            <span className={s.bar} style={{ width: '65%' }} />
            <span className={s.bar} style={{ width: '72%' }} />
          </div>
        </div>
        <ul className={`${s.menu} ${lighter ? s.high : s.same} ${open ? s.open : ''}`}>
          <li>Rename</li>
          <li>Duplicate</li>
          <li className={s.danger}>Delete</li>
        </ul>
      </div>
      <div className={`${s.note} ${lighter ? s.good : s.bad} ${note ? s.show : ''}`}>
        {lighter ? 'The menu stands out' : 'The menu blends in'}
      </div>
    </div>
  );
}

export const Before = () => <Demo lighter={false} />;
export const After = () => <Demo lighter />;
