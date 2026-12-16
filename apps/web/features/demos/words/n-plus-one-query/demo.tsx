'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const FIRST = 500;
const EACH = 140;
const OUT = 5400;
const POSTS = 20;
const SHOWN = 6; // log lines that fit

function Demo({ joined }: { joined: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t >= FIRST && t < OUT;
  const k = live ? Math.floor((t - FIRST) / EACH) : -1; // queries sent so far, minus 1
  const total = joined ? 2 : POSTS + 1;
  const sent = Math.min(total, joined ? (k >= 0 ? 1 : 0) + (k >= 3 ? 1 : 0) : k + 1);
  const log = Array.from({ length: sent }, (_, i) =>
    i === 0 ? 'get posts' : joined ? `get authors (${POSTS})` : `get author ${i}`,
  );
  const authors = joined ? (sent >= 2 ? POSTS : 0) : Math.max(0, sent - 1);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.body}>
          <div className={s.posts} aria-hidden>
            {Array.from({ length: POSTS }, (_, i) => (
              <i key={i} className={s.post} data-on={i < authors} />
            ))}
          </div>
          <div className={s.log}>
            {log.slice(-SHOWN).map((line, i) => (
              <code key={log.length - Math.min(SHOWN, log.length) + i} className={s.line}>
                {line}
              </code>
            ))}
          </div>
        </div>
        <div className={s.foot}>
          <span className={s.label}>Queries</span>
          <span className={`${s.count} ${sent === total ? (joined ? s.good : s.bad) : ''}`}>{sent}</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo joined={false} />;
export const After = () => <Demo joined />;
