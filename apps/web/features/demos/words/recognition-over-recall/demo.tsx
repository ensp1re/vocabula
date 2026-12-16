'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const OUT = 4400;
const TYPE_FROM = 900; // Before: the user types a code from memory, 5 letters per second
const GUESS = 'KB-117';
const ERROR = 2400;
const GO = 800; // After: the cursor goes to the 2nd recent item
const PICK = GO + 600;
const RECENT = [
  { name: 'Blue mug', code: 'MG-204' },
  { name: 'Steel bottle', code: 'BT-310' },
  { name: 'Canvas bag', code: 'CB-077' },
];
const PICKED = RECENT[1];

const Icon = ({ ok }: { ok: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={ok ? 'M5 12.5l4.5 4.5L19 7' : 'M6 6l12 12M18 6L6 18'} />
  </svg>
);

function Demo({ recent }: { recent: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < OUT;
  const typing = !recent && live && t >= TYPE_FROM;
  const guess = typing ? GUESS.slice(0, Math.min(GUESS.length, Math.floor((t - TYPE_FROM) / 200))) : '';
  const picked = recent && live && t >= PICK;
  const wrong = !recent && live && t >= ERROR;
  const value = recent ? (picked ? PICKED.code : '') : guess;
  const status = wrong || (picked && t >= PICK + 200);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <span className={s.label}>Reorder an item</span>
        <div className={`${s.field} ${wrong ? s.badBorder : ''}`}>
          {value ? <span className={s.mono}>{value}</span> : <span className={s.placeholder}>Product code</span>}
          {!recent && live && t >= TYPE_FROM - 300 && !wrong && <i className={s.caret} />}
        </div>
        <div className={recent ? s.list : s.blank}>
          {recent ? (
            <>
              {RECENT.map((item, i) => (
                <div key={item.code} className={`${s.row} ${picked && i === 1 ? s.hit : ''}`}>
                  <span>{item.name}</span>
                  <span className={s.mono}>{item.code}</span>
                </div>
              ))}
              <svg
                className={s.cursor}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden
                style={{
                  left: t >= GO ? '40%' : '88%',
                  top: t >= GO ? '50%' : '100%',
                  opacity: live ? 1 : 0,
                  transition: `left ${t >= GO ? 600 : 0}ms ease-in-out, top ${t >= GO ? 600 : 0}ms ease-in-out, opacity 0.2s`,
                }}
              >
                <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
              </svg>
            </>
          ) : (
            <span>Nothing to pick from</span>
          )}
        </div>
        <div className={`${s.status} ${status && live ? s.show : ''} ${recent ? s.good : s.bad}`}>
          <Icon ok={recent} />
          {recent ? `${PICKED.name} added` : `No item has code ${GUESS}`}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo recent={false} />;
export const After = () => <Demo recent />;
