'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 8000;
const FIRST = 800; // the first step starts
const STEP = 1200; // After: each step takes this long
const RENAME = 1400; // Before: the rename runs

const STEPS = ['Add full_name', 'Write to both', 'Copy old data', 'Read full_name', 'Remove name'];

type Mark = 'pending' | 'current' | 'done' | 'failed';

function Icon({ mark }: { mark: Mark }) {
  return (
    <svg className={s.icon} data-mark={mark} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {mark === 'done' && <path d="M5 12l5 5L20 7" />}
      {mark === 'failed' && <path d="M6 6l12 12M18 6L6 18" />}
      {mark === 'current' && <circle cx="12" cy="12" r="5" fill="currentColor" stroke="none" />}
      {mark === 'pending' && <circle cx="12" cy="12" r="7" strokeWidth="2" />}
    </svg>
  );
}

function Demo({ steps }: { steps: boolean }) {
  const { t } = useLoop(LOOP);
  // After: index of the running step (5 means all done). Before: 0 is the rename.
  const idx = t < FIRST ? -1 : Math.min(5, Math.floor((t - FIRST) / STEP));
  const renamed = t >= RENAME;

  const hasNew = steps ? idx >= 0 : renamed;
  const hasOld = steps ? idx < 4 : !renamed;
  const newValue = steps ? (idx >= 2 ? 'Ana Li' : 'null') : 'Ana Li';

  const list = steps ? STEPS : ['Rename name to full_name'];
  const marks: Mark[] = list.map((_, i) =>
    steps ? (i < idx ? 'done' : i === idx ? 'current' : 'pending') : renamed ? 'failed' : t >= FIRST ? 'current' : 'pending',
  );

  const oldCrashed = !steps && renamed;
  const oldRetired = steps && idx >= 4;
  const newReads = steps ? (idx < 1 ? 'not deployed' : idx < 3 ? 'writes both' : 'reads full_name') : renamed ? 'reads full_name' : 'not deployed';
  const newRunning = steps ? idx >= 1 : renamed;

  return (
    <div className={s.root}>
      <div className={s.table}>
        <div className={s.cell} data-on={true}>
          <code className={s.col}>id</code>
          <code className={s.val}>1</code>
        </div>
        <div className={s.cell} data-on={hasOld}>
          <code className={s.col}>name</code>
          <code className={s.val}>Ana Li</code>
        </div>
        <div className={`${s.cell} ${s.fresh}`} data-on={hasNew}>
          <code className={s.col}>full_name</code>
          <code className={`${s.val} ${newValue === 'null' ? s.muted : ''}`}>{newValue}</code>
        </div>
      </div>

      <div className={s.apps}>
        <div className={s.app}>
          <div className={s.line}>
            <span className={s.appName}>Old app</span>
            <span className={`${s.status} ${oldCrashed ? s.bad : oldRetired ? s.muted : s.good}`}>
              {oldRetired ? 'Retired' : oldCrashed ? 'Crashes' : 'Works'}
            </span>
          </div>
          <code className={s.small}>reads name</code>
        </div>
        <div className={s.app}>
          <div className={s.line}>
            <span className={s.appName}>New app</span>
            <span className={`${s.status} ${s.good}`} data-show={newRunning}>Works</span>
          </div>
          <code className={s.small}>{newReads}</code>
        </div>
      </div>

      <ol className={s.steps}>
        {Array.from({ length: 5 }, (_, i) => (
          <li key={i} className={s.step} data-mark={list[i] ? marks[i] : 'none'}>
            <Icon mark={marks[i] ?? 'pending'} />
            <span>{list[i] ?? ' '}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const Before = () => <Demo steps={false} />;
export const After = () => <Demo steps />;
