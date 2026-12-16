'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const HOVER = 900; // the pointer reaches the link
const CLICK = 2000;
const LOAD = 800; // loading takes 800 ms on both sides
const READY = HOVER + LOAD; // prefetch finishes while the pointer waits
const RESET = 5200;

function Demo({ prefetch }: { prefetch: boolean }) {
  const { t } = useLoop(LOOP);
  const clicked = t >= CLICK && t < RESET;
  // Before: the load starts at the click. After: it already finished during the hover.
  const open = clicked && (prefetch || t >= CLICK + LOAD);
  const progress = !prefetch && clicked && !open ? (t - CLICK) / LOAD : 0;
  const hint = prefetch && t >= HOVER && t < RESET ? (t >= READY ? 'Ready' : 'Loading in background') : '';

  return (
    <div className={s.root}>
      <div className={s.frame}>
        <div className={s.bar}>
          <div className={s.barFill} style={{ width: `${progress * 100}%`, opacity: progress > 0 ? 1 : 0 }} />
        </div>
        <div className={`${s.view} ${open ? s.gone : ''}`}>
          <div className={s.heading}>Home</div>
          <div className={s.linkWrap}>
            <button type="button" tabIndex={-1} className={`${s.link} ${clicked && t < CLICK + 150 ? s.press : ''}`}>
              Quarterly report
            </button>
            <svg className={s.cursor} data-in={t >= 400 && t < RESET} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
          <div className={`${s.hint} ${hint === 'Ready' ? s.good : ''}`}>{hint}</div>
        </div>
        <div className={`${s.view} ${open ? '' : s.gone}`}>
          <div className={s.heading}>Quarterly report</div>
          <div className={s.chart}>
            {[40, 62, 50, 80].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className={`${s.caption} ${open ? (prefetch ? s.good : s.bad) : ''}`}>
        {open ? (prefetch ? 'Waited 0 ms' : `Waited ${LOAD} ms`) : ''}
      </div>
    </div>
  );
}

export const Before = () => <Demo prefetch={false} />;
export const After = () => <Demo prefetch />;
