'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const START = 1000;
const RESULT = 3400;

type Status = 'ok' | 'wrong' | 'missed' | 'kept';
// Text replace edits every line that contains the text, and misses a call split over two lines.
// A codemod edits only real calls, however they are written.
const ROWS = [
  { from: 'getUser(id)', to: 'fetchUser(id)', text: 'ok', tree: 'ok' },
  { from: 'getUserName(id)', to: 'fetchUserName(id)', text: 'wrong', tree: 'kept' },
  { from: '// getUser is slow', to: '// fetchUser is slow', text: 'wrong', tree: 'kept' },
  { from: 'getUser(', to: 'fetchUser(', text: 'missed', tree: 'ok' },
  { from: '  id)', to: '  id)', text: null, tree: null },
] as const;
const LABEL: Record<Status, string> = { ok: 'Changed', wrong: 'Wrong', missed: 'Missed', kept: 'Kept' };

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const Cross = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

function Demo({ tree }: { tree: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>{tree ? 'Codemod' : 'Find and replace'}</div>
        {ROWS.map((row, i) => {
          const status: Status | null = tree ? row.tree : row.text;
          const at = START + i * 250;
          const edited = live && t >= at && (status === 'ok' || status === 'wrong');
          const shown = live && t >= at + 500;
          return (
            <div key={i} className={s.line}>
              <span className={`${s.text} ${edited ? s.changed : ''} ${status === 'wrong' && shown ? s.bad : ''}`}>
                {edited ? row.to : row.from}
              </span>
              {status && (
                <span className={`${s.status} ${s.fade} ${shown ? s.in : ''} ${s[status]}`}>
                  {status === 'ok' && <Check />}
                  {(status === 'wrong' || status === 'missed') && <Cross />}
                  {LABEL[status]}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className={`${s.out} ${live && t >= RESULT ? s.in : ''} ${tree ? s.good : s.bad}`}>
        {tree ? <Check /> : <Cross />}
        {tree ? '120 calls changed, 0 wrong' : '2 wrong edits, 1 missed'}
      </div>
    </div>
  );
}

export const Before = () => <Demo tree={false} />;
export const After = () => <Demo tree />;
