'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const TEXT = 'Great article';
const TYPE_START = 400;
const STEP = 70;
const CLICK = 2300;
const RESET = 5400;

function Demo({ plain }: { plain: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const clicked = live && t >= CLICK;
  const posted = plain && clicked && t >= CLICK + 200; // a plain form post sends the comment
  const typed = live ? Math.min(TEXT.length, Math.max(0, Math.floor((t - TYPE_START) / STEP))) : 0;
  const text = posted ? '' : TEXT.slice(0, typed);

  return (
    <div className={s.root}>
      <div className={s.fail}>
        <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
        app.js failed to load
      </div>
      <div className={s.card}>
        <form className={s.form} onSubmit={(e) => e.preventDefault()}>
          <div className={s.field}>
            {text}
            {!posted && <i className={s.caret} />}
          </div>
          <div className={s.btnWrap}>
            <button type="submit" tabIndex={-1} className={`${s.post} ${clicked && t < CLICK + 150 ? s.press : ''}`}>
              Post
            </button>
            <svg className={s.cursor} data-in={t >= 1700 && live} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
        </form>
        <div className={s.comment} style={{ opacity: posted ? 1 : 0 }}>
          <b>You</b> Great article
        </div>
      </div>
      <div className={`${s.caption} ${clicked ? (plain ? s.good : s.bad) : ''}`}>
        {!clicked ? '' : plain ? 'Plain HTML posted it. JS adds extras.' : 'The button does nothing'}
      </div>
    </div>
  );
}

export const Before = () => <Demo plain={false} />;
export const After = () => <Demo plain />;
