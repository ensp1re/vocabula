'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const FIRST = 600; // first Tab press
const STEP = 900;
const RESET = 4400;
// Focus order, one stop per Tab press. Plain spans, so the demo never takes real focus.
const STOPS = ['email', 'push', 'cancel', 'save'];

function Demo({ visible }: { visible: boolean }) {
  const { t } = useLoop(LOOP);
  const presses = t < FIRST || t >= RESET ? 0 : Math.min(STOPS.length, Math.floor((t - FIRST) / STEP) + 1);
  const focus = STOPS[presses - 1];
  const tabDown = presses > 0 && t < FIRST + STOPS.length * STEP && (t - FIRST) % STEP < 150;
  const f = (id: string) => (focus === id ? s.focus : '');

  return (
    <div className={`${s.root} ${visible ? s.visible : ''}`}>
      <div className={s.card}>
        <div className={s.title}>Notifications</div>
        <div className={s.row}>
          <span className={`${s.check} ${f('email')}`}>
            <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
              <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Email me updates
        </div>
        <div className={s.row}>
          <span className={`${s.switch} ${f('push')}`} />
          Push alerts
        </div>
        <div className={s.btns}>
          <span className={`${s.btn} ${f('cancel')}`}>Cancel</span>
          <span className={`${s.btn} ${s.primary} ${f('save')}`}>Save</span>
        </div>
      </div>
      <div className={s.read}>
        <kbd className={`${s.kbd} ${tabDown ? s.down : ''}`}>Tab</kbd>
        <span className={`${s.cap} ${visible ? s.good : s.bad}`}>{visible ? 'A ring shows where you are' : 'No sign of focus'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo visible={false} />;
export const After = () => <Demo visible />;
