'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const SHOW = 400;
const AIM = 1000;
const CLOSE = 1900;

function Demo({ animated }: { animated: boolean }) {
  const { t } = useLoop(LOOP);
  const on = t >= SHOW && t < CLOSE;

  return (
    <div className={`${s.root} ${animated ? s.animated : ''}`}>
      <div className={`${s.frame} ${on ? s.on : ''}`}>
        <div className={s.page}>
          <i />
          <i />
          <i />
        </div>
        <div className={s.dock}>
          <div className={s.box}>
            <div className={s.toast}>
              <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden>
                <path d="M20 6L9 17l-5-5" fill="none" stroke="var(--good)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Saved</span>
              <svg className={s.x} width="10" height="10" viewBox="0 0 24 24" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <svg className={s.cursor} data-in={t >= AIM && t < CLOSE + 300} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
      <div className={`${s.cap} ${animated ? s.good : s.bad}`}>{animated ? 'Fades out in 150 ms' : 'Gone in one frame'}</div>
    </div>
  );
}

export const Before = () => <Demo animated={false} />;
export const After = () => <Demo animated />;
