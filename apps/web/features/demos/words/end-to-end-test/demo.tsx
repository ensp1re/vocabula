'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const IN = 800; // cursor arrives
const CLICK = 2600; // click on Pay
const RESULT = CLICK + 250; // nothing happens
const VERDICT = 3800;

type Check = 'pass' | 'fail' | 'run' | 'none';

function Mark({ kind }: { kind: Check }) {
  if (kind === 'none') return <span className={s.dash} aria-hidden />;
  const tone = kind === 'pass' ? s.good : kind === 'fail' ? s.bad : s.muted;
  return (
    <svg className={`${s.mark} ${tone}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === 'pass' && <path d="M5 12l5 5L20 7" />}
      {kind === 'fail' && <path d="M6 6l12 12M18 6L6 18" />}
      {kind === 'run' && <circle className={s.spin} cx="12" cy="12" r="8" strokeDasharray="12 8" />}
    </svg>
  );
}

function Demo({ e2e }: { e2e: boolean }) {
  const { t } = useLoop(LOOP);
  const pressed = t >= CLICK && t < CLICK + 150;
  const stuck = t >= RESULT;

  const unit = (at: number): Check => (t >= at ? 'pass' : 'run');
  const end: Check = !e2e ? 'none' : stuck ? 'fail' : t >= IN ? 'run' : 'none';
  const rows: [string, Check][] = [
    ['Cart total', unit(300)],
    ['Card form', unit(500)],
    ['Pay button', unit(700)],
    ['End-to-end', end],
  ];

  return (
    <div className={s.root}>
      <div className={s.row}>
        <div className={s.card}>
          <span className={s.label}>Tests</span>
          <ul className={s.list}>
            {rows.map(([name, kind]) => (
              <li key={name} className={s.item}>
                <Mark kind={kind} />
                <span className={s.name}>{name}</span>
                <span className={`${s.result} ${kind === 'pass' ? s.good : kind === 'fail' ? s.bad : s.muted}`}>{kind === 'run' ? '' : kind}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.card}>
          <span className={s.label}>Checkout</span>
          <div className={s.line}><span>Book</span><span className={s.num}>$24</span></div>
          <div className={s.btnWrap}>
            <button type="button" tabIndex={-1} className={`${s.pay} ${pressed ? s.press : ''}`}>Pay $24</button>
            <svg className={s.cursor} data-in={t >= IN && t < 6600} data-press={pressed} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </div>
          <span className={`${s.msg} ${s.bad}`} data-on={stuck}>Nothing happens</span>
        </div>
      </div>

      <span className={`${s.verdict} ${e2e ? s.good : s.bad}`} data-on={t >= VERDICT}>
        {e2e ? 'Caught before shipping' : 'Ships broken: no one can pay'}
      </span>
    </div>
  );
}

export const Before = () => <Demo e2e={false} />;
export const After = () => <Demo e2e />;
