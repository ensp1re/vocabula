'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const FIRST = 900; // first Tab press
const STEP = 800;
const RESET = 5800;

// Where focus is after 0 to 5 Tab presses.
const BEFORE = ['cancel', 'delete', 'home', 'pricing', 'docs', 'docs'];
const AFTER = ['cancel', 'delete', 'close', 'cancel', 'delete', 'close'];

function Demo({ trap }: { trap: boolean }) {
  const { t } = useLoop(LOOP);
  const presses = t < FIRST ? 0 : Math.min(5, Math.floor((t - FIRST) / STEP) + 1);
  const focus = (trap ? AFTER : BEFORE)[t >= RESET ? 0 : presses];
  const leaked = !trap && (focus === 'home' || focus === 'pricing' || focus === 'docs');
  const wrapped = trap && presses >= 3;
  const tabDown = t >= FIRST && t < RESET && (t - FIRST) % STEP < 150;
  const f = (id: string) => (focus === id ? s.focus : '');

  return (
    <div className={s.root}>
      <div className={s.page}>
        <div className={s.nav}>
          <span className={`${s.link} ${f('home')}`}>Home</span>
          <span className={`${s.link} ${f('pricing')}`}>Pricing</span>
          <span className={`${s.link} ${f('docs')}`}>Docs</span>
        </div>
        <span className={s.line} />
        <span className={s.line} />
        <div className={s.scrim}>
          <div className={s.dialog}>
            <span className={`${s.close} ${f('close')}`}>
              <svg width="8" height="8" viewBox="0 0 24 24" aria-hidden>
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <div className={s.q}>Delete project?</div>
            <div className={s.btns}>
              <span className={`${s.btn} ${f('cancel')}`}>Cancel</span>
              <span className={`${s.btn} ${s.danger} ${f('delete')}`}>Delete</span>
            </div>
          </div>
        </div>
      </div>
      <div className={s.read}>
        <kbd className={`${s.kbd} ${tabDown ? s.down : ''}`}>Tab</kbd>
        <span className={`${s.msg} ${leaked || wrapped ? s.show : ''} ${trap ? s.good : s.bad}`}>
          {trap ? 'Focus stays in the dialog' : 'Focus left the dialog'}
        </span>
      </div>
    </div>
  );
}

export const Before = () => <Demo trap={false} />;
export const After = () => <Demo trap />;
