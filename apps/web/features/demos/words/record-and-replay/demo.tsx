'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const FIRST = 900;
const GAP = 1000;
const WORK = 600; // how long a step runs
const VERDICT = 4300;

type Step = [name: string, code: number];

const GUESSED: Step[] = [
  ['Add a mug', 200],
  ['Click checkout', 200],
  ['Click checkout again', 200],
];
const RECORDED: Step[] = [
  ['Add a mug', 200],
  ['Apply code SAVE10', 200],
  ['Click checkout', 500],
];

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg className={ok ? s.good : s.bad} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ok ? <path d="M5 12l5 5L20 7" /> : <path d="M6 6l12 12M18 6L6 18" />}
    </svg>
  );
}

function Demo({ replay }: { replay: boolean }) {
  const { t } = useLoop(LOOP);
  const steps = replay ? RECORDED : GUESSED;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.report}>
          <span className={s.label}>User report</span>
          <span className={s.quote}>“The cart broke”</span>
        </div>
        <div className={s.label}>{replay ? 'Recorded session' : 'Guessed steps'}</div>
        <ul className={s.steps}>
          {steps.map(([name, code], i) => {
            const start = FIRST + i * GAP;
            const active = t >= start && t < start + WORK;
            const done = t >= start + WORK;
            return (
              <li key={name} className={`${s.step} ${active ? s.active : ''}`} data-on={t >= start}>
                <span className={s.icon}>
                  {active && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" aria-hidden>
                      <circle className={s.spin} cx="12" cy="12" r="8" strokeDasharray="12 8" />
                    </svg>
                  )}
                  {done && <Mark ok={code < 400} />}
                </span>
                <span className={s.name}>{name}</span>
                <code className={`${s.code} ${done && code >= 400 ? s.bad : ''}`}>{done ? code : ''}</code>
              </li>
            );
          })}
        </ul>
        <div className={`${s.verdict} ${t >= VERDICT ? s.show : ''} ${replay ? s.good : s.bad}`}>
          {replay ? 'Bug reproduced' : 'Cannot reproduce it'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo replay={false} />;
export const After = () => <Demo replay />;
