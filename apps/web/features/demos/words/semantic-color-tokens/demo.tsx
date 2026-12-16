'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const DARK_ON = 2200;
const DARK_OFF = 5400;
const NOTE_ON = 2900;

function Demo({ tokens }: { tokens: boolean }) {
  const { t } = useLoop(LOOP);
  const dark = t >= DARK_ON && t < DARK_OFF;
  const note = t >= NOTE_ON && t < DARK_OFF;
  // Hard-coded colors keep their light values in the dark theme. Pinning the scheme on one element does that.
  const hard = tokens ? undefined : 'light';

  return (
    <div className={s.root}>
      <div className={s.modeRow}>
        <span className={s.modeLabel}>Theme</span>
        <span className={s.mode}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {dark ? (
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </>
            )}
          </svg>
          {dark ? 'Dark' : 'Light'}
        </span>
      </div>

      <div className={s.app} data-scheme={dark ? 'dark' : 'light'}>
        <div className={s.head} data-scheme={hard}>Orders</div>
        <div className={s.item}>
          <div className={s.name} data-scheme={hard}>Order 1042</div>
          <div className={s.sub} data-scheme={hard}>Ships on Friday</div>
          <div className={s.rule} data-scheme={hard} />
        </div>
        <div className={s.pay}>
          <span className={s.danger} data-scheme={hard}>Payment failed</span>
          <button type="button" tabIndex={-1} className={s.btn}>Retry</button>
        </div>
      </div>

      <div className={`${s.note} ${tokens ? s.good : s.bad} ${note ? s.show : ''}`}>
        {tokens ? 'Everything stays readable' : 'Text and borders break'}
      </div>
    </div>
  );
}

export const Before = () => <Demo tokens={false} />;
export const After = () => <Demo tokens />;
