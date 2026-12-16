'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const RESET = 4400;
const WORD = 'layout';
const FIRST = 300; // first key press
const STEP = 150; // one key every 150 ms
const WAIT = 300; // debounce wait after the last key
const LAST = FIRST + STEP * (WORD.length - 1);

function Demo({ debounced }: { debounced: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const typed = live && t >= FIRST ? Math.min(WORD.length, Math.floor((t - FIRST) / STEP) + 1) : 0;
  const done = live && t >= LAST;

  // The text of each request that has been sent so far.
  const requests: string[] = [];
  if (live) {
    if (debounced) {
      if (t >= LAST + WAIT) requests.push(WORD);
    } else {
      for (let i = 1; i <= typed; i++) requests.push(WORD.slice(0, i));
    }
  }
  const last = requests[requests.length - 1];

  return (
    <div className={s.root}>
      <div className={s.input}>
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden>
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span>{WORD.slice(0, typed)}</span>
        <i className={s.caret} />
      </div>
      <div className={s.results}>
        {last ? (
          // key restarts the flash on every new result, so extra requests flicker
          <span key={requests.length} className={s.flash}>
            Results for “{last}”
          </span>
        ) : (
          <span className={s.dim}>No results yet</span>
        )}
      </div>
      <div className={s.log}>
        {Array.from({ length: WORD.length }, (_, i) => (
          <div key={i} className={s.row} style={{ opacity: requests[i] ? 1 : 0 }}>
            GET /search?q={requests[i] ?? ''}
          </div>
        ))}
      </div>
      <div className={`${s.caption} ${debounced ? s.good : s.bad}`} style={{ visibility: (debounced ? requests.length > 0 : done) ? 'visible' : 'hidden' }}>
        {debounced ? `1 request, ${WAIT} ms after the last key` : `${requests.length} requests`}
      </div>
    </div>
  );
}

export const Before = () => <Demo debounced={false} />;
export const After = () => <Demo debounced />;
