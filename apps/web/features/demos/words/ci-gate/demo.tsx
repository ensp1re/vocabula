'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7200;
const IN = 600; // cursor arrives
const TRY = 1800; // click on Merge (Before), or a click that does nothing (After)
const COMMIT = 3000; // After: new commit "Fix test"
const PASS = 3800; // After: tests pass
const CLICK_AFTER = 4400;

type Check = 'pass' | 'fail' | 'run';

function Mark({ kind }: { kind: Check }) {
  const tone = kind === 'pass' ? s.good : kind === 'fail' ? s.bad : s.muted;
  return (
    <svg className={`${s.mark} ${tone}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === 'pass' && <path d="M5 12l5 5L20 7" />}
      {kind === 'fail' && <path d="M6 6l12 12M18 6L6 18" />}
      {kind === 'run' && <circle className={s.spin} cx="12" cy="12" r="8" strokeDasharray="12 8" />}
    </svg>
  );
}

function Demo({ gate }: { gate: boolean }) {
  const { t } = useLoop(LOOP);
  const click = gate ? CLICK_AFTER : TRY;
  const merged = t >= click + 100;
  const tests: Check = gate ? (t >= PASS ? 'pass' : t >= COMMIT ? 'run' : 'fail') : 'fail';
  const canMerge = !gate || t >= PASS;
  const mainAt = click + 300;
  const mainDone = click + (gate ? 1200 : 1600);
  const pressed =
    (t >= click && t < click + 150) || (gate && t >= TRY && t < TRY + 150);

  let msg = '';
  let tone = s.muted;
  if (merged) [msg, tone] = ['Merged', s.good];
  else if (gate && t >= PASS) [msg, tone] = ['All checks passed', s.good];
  else if (gate && t >= COMMIT) msg = 'New commit: Fix test';
  else if (gate && t >= 1200) [msg, tone] = ['Required check failed: tests', s.bad];

  const checks: [string, Check, string][] = [
    ['Lint', 'pass', 'passed'],
    ['Type check', 'pass', 'passed'],
    ['Tests', tests, tests === 'pass' ? 'passed' : tests === 'run' ? 'running' : 'failed'],
  ];

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.title}>Fix price rounding</span>
          <span className={`${s.badge} ${merged ? s.merged : ''}`}>{merged ? 'Merged' : 'Open'}</span>
        </div>
        <ul className={s.checks}>
          {checks.map(([name, kind, text]) => (
            <li key={name} className={s.check}>
              <Mark kind={kind} />
              <span className={s.name}>{name}</span>
              <span className={`${s.result} ${kind === 'pass' ? s.good : kind === 'fail' ? s.bad : s.muted}`}>{text}</span>
            </li>
          ))}
        </ul>
        <div className={s.foot}>
          <div className={s.btnWrap}>
            <button type="button" tabIndex={-1} disabled={!canMerge || merged} className={`${s.merge} ${pressed && canMerge ? s.press : ''}`}>Merge</button>
            <svg className={s.cursor} data-in={t >= IN && t < 6800} data-press={pressed} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
          <span className={`${s.msg} ${tone}`}>{msg}</span>
        </div>
      </div>

      <div className={`${s.main} ${t >= mainAt ? s.show : ''} ${t >= mainDone ? (gate ? s.good : s.bad) : s.muted}`}>
        <code className={s.mono}>main</code>: {t < mainDone ? 'checking' : gate ? 'all checks passed' : 'tests failing'}
      </div>
    </div>
  );
}

export const Before = () => <Demo gate={false} />;
export const After = () => <Demo gate />;
