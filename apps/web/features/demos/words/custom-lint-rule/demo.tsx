'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const WRITE = 800; // the AI writes a raw button
const FLAG = 1600; // After: the rule marks it in the editor
const FAIL = 2400; // After: CI fails
const FIX = 3400; // After: the AI switches to Button
const PASS = 1800; // Before: nothing checks, CI passes
const RESULT_BEFORE = 2600;
const RESULT_AFTER = 4000;

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const Cross = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

function Demo({ lint }: { lint: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const on = (ms: number) => (live && t >= ms ? s.in : '');
  const fixed = lint && live && t >= FIX;
  const flagged = lint && live && t >= FLAG && !fixed;
  const tag = fixed ? 'Button' : 'button';

  const ciAt = lint ? FAIL : PASS;
  const ci = lint && !fixed ? 'failed' : 'passed';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>team-rules.md</div>
        <div className={s.rule}>Use our Button, not a raw button</div>
      </div>

      <div className={s.card}>
        <div className={s.head}>settings.tsx</div>
        <div className={`${s.code} ${s.fade} ${on(WRITE)}`}>
          {'<'}
          <span className={flagged ? s.squiggle : ''}>{tag}</span>
          {' onClick={save}>Save</'}{tag}{'>'}
        </div>
        <div className={`${s.msg} ${s.fade} ${flagged ? s.in : ''}`}>Use Button from @/ui</div>
      </div>

      <div className={s.bottom}>
        <div className={`${s.out} ${on(lint ? RESULT_AFTER : RESULT_BEFORE)} ${lint ? s.good : s.bad}`}>
          {lint ? <Check /> : <Cross />}
          {lint ? 'Rule enforced' : 'Raw button shipped'}
        </div>
        <b className={`${s.ci} ${s.fade} ${on(ciAt)} ${lint ? s[ci] : ''}`}>CI {ci}</b>
      </div>
    </div>
  );
}

export const Before = () => <Demo lint={false} />;
export const After = () => <Demo lint />;
