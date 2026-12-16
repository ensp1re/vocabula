'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const CLICK = 1000;
const REPLY = 2000; // the request takes 1 s on both sides
const RESET = 4200;
const BASE = 24;

function Demo({ optimistic }: { optimistic: boolean }) {
  const { t, n } = useLoop(LOOP);
  const fail = n % 3 === 2; // every third loop the request fails
  const clicked = t >= CLICK && t < RESET;
  const replied = t >= REPLY && t < RESET;
  const pending = clicked && !replied;
  const liked = optimistic ? clicked && !(replied && fail) : replied && !fail;
  const spinner = !optimistic && pending;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.author}>
          <span className={s.avatar}>M</span>
          <div>
            <div className={s.name}>Maya Chen</div>
            <div className={s.time}>2h ago</div>
          </div>
        </div>
        <p className={s.text}>Finally shipped the new onboarding. Thanks to everyone who tested it.</p>
        <div className={s.foot}>
          <div className={s.btnWrap}>
            <button type="button" tabIndex={-1} className={`${s.like} ${liked ? s.liked : ''} ${clicked && t < CLICK + 150 ? s.press : ''}`}>
              {spinner ? (
                <span className={s.spin} />
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"
                    fill={liked ? 'var(--bad)' : 'none'}
                    stroke={liked ? 'var(--bad)' : 'currentColor'}
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <span className={s.count}>{BASE + (liked ? 1 : 0)}</span>
            </button>
            <svg className={s.cursor} data-in={t >= 500 && t < RESET} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
          <span className={s.reply}>6 replies</span>
        </div>
      </div>
      <div className={`${s.toast} ${replied && fail ? s.show : ''}`}>Couldn’t like, try again</div>
    </div>
  );
}

export const Before = () => <Demo optimistic={false} />;
export const After = () => <Demo optimistic />;
