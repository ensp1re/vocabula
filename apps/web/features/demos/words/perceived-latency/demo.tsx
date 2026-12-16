'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const CLICK = 700;
const WAIT = 1500; // real wait, the same on both sides
const BARS = [40, 55, 35, 70, 60, 85];

function Report({ skeleton }: { skeleton?: boolean }) {
  const sk = skeleton ? s.sk : '';
  return (
    <div className={s.report}>
      <div className={s.stat}>
        <span className={`${s.label} ${sk}`}>{!skeleton && 'Revenue'}</span>
        <span className={`${s.big} ${sk}`}>{!skeleton && '$4,280'}</span>
        <span className={`${s.delta} ${sk}`}>{!skeleton && '+12% vs last week'}</span>
      </div>
      <div className={s.bars}>
        {BARS.map((h, i) => (
          <span key={i} className={`${s.col} ${skeleton ? s.sk : s.real}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function Demo({ smooth }: { smooth: boolean }) {
  const { t } = useLoop(LOOP);
  const waiting = t >= CLICK && t < CLICK + WAIT;
  const done = t >= CLICK + WAIT;
  const elapsed = Math.min(Math.max(t - CLICK, 0), WAIT);
  const busy = smooth && waiting;
  const press = smooth && t >= CLICK && t < CLICK + 150;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.title}>Sales report</span>
          <span className={s.timer}>Real wait {(elapsed / 1000).toFixed(1)} s</span>
        </div>
        <div className={s.btnWrap}>
          <button type="button" tabIndex={-1} className={`${s.btn} ${busy ? s.busy : ''} ${press ? s.press : ''}`}>
            {busy && <span className={s.spin} />}
            {busy ? 'Generating…' : 'Generate report'}
            {busy && <span className={s.progress} style={{ width: `${(elapsed / WAIT) * 100}%` }} />}
          </button>
          <svg className={s.cursor} data-in={t >= 250} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
          </svg>
        </div>
        <div className={s.out}>
          {done ? <Report /> : busy ? <Report skeleton /> : <p className={s.empty}>No report yet</p>}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo smooth={false} />;
export const After = () => <Demo smooth />;
