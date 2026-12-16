'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const CLICK = 900;
const GONE_AFTER = 1000; // After: deleted at once
const OK = 2300; // Before: second click, on the dialog
const GONE_BEFORE = 2400;
const TOAST_END = 6000; // the toast stays for 5 s
const RESET = 6500;

const MAILS = [
  ['Ana', 'Lunch on Friday?'],
  ['Shop', '50% off, today only'],
  ['Sam', 'Notes from the call'],
];

const Cursor = ({ on }: { on: boolean }) => (
  <svg className={s.cursor} data-in={on} width="14" height="14" viewBox="0 0 16 16" aria-hidden>
    <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
  </svg>
);

const Trash = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden>
    <path
      d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Demo({ undo }: { undo: boolean }) {
  const { t } = useLoop(LOOP);
  const goneAt = undo ? GONE_AFTER : GONE_BEFORE;
  const gone = t >= goneAt && t < RESET;
  const dialog = !undo && t >= 1000 && t < GONE_BEFORE;
  const toast = undo && t >= GONE_AFTER && t < TOAST_END;
  const left = Math.max(0, 1 - (t - GONE_AFTER) / (TOAST_END - GONE_AFTER));

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.title}>Inbox</div>
        {MAILS.map(([from, subject], i) => (
          <div key={from} className={`${s.row} ${i === 1 && gone ? s.gone : ''}`}>
            <span className={s.from}>{from}</span>
            <span className={s.subject}>{subject}</span>
            {i === 1 ? (
              <span className={s.btnWrap}>
                <span className={`${s.del} ${t >= CLICK && t < CLICK + 150 ? s.press : ''}`}>
                  <Trash />
                </span>
                <Cursor on={t >= 400 && t < CLICK + 300} />
              </span>
            ) : (
              <span className={s.btnWrap}>
                <span className={s.del} style={{ opacity: 0.4 }}>
                  <Trash />
                </span>
              </span>
            )}
          </div>
        ))}
        <div className={`${s.scrim} ${dialog ? s.show : ''}`}>
          <div className={s.dialog}>
            <div className={s.q}>Are you sure?</div>
            <div className={s.btns}>
              <span className={s.cancel}>Cancel</span>
              <span className={`${s.ok} ${t >= OK && t < OK + 150 ? s.press : ''}`}>
                Delete
                <Cursor on={t >= 1500 && t < OK + 300} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={`${s.toast} ${toast ? s.show : ''}`}>
        <span>Deleted.</span>
        <span className={s.undo}>Undo</span>
        <span className={s.bar} style={{ transform: `scaleX(${left})` }} />
      </div>

      <div className={`${s.read} ${t >= goneAt + 200 && t < RESET ? s.show : ''} ${undo ? s.good : s.bad}`}>
        {undo ? '1 click. Undo for 5 s.' : '2 clicks. No undo.'}
      </div>
    </div>
  );
}

export const Before = () => <Demo undo={false} />;
export const After = () => <Demo undo />;
