'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const TYPE_FROM = 600;
const CHAR = 100; // ms per typed character
const TYPED = '(555) 123-4567';
const BLUR = 2300;
const RESET = 4400;
const CLEAN = '555 123 4567';

const Mark = ({ ok }: { ok: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={ok ? 'M5 12.5l4.5 4.5L19 7' : 'M6 6l12 12M18 6L6 18'} />
  </svg>
);

function Demo({ forgiving }: { forgiving: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const typed = live ? TYPED.slice(0, Math.min(TYPED.length, Math.max(0, Math.floor((t - TYPE_FROM) / CHAR)))) : '';
  const focus = live && t >= TYPE_FROM - 200 && t < BLUR;
  const done = live && t >= BLUR;
  const value = forgiving && done ? CLEAN : typed;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <span className={s.label}>Phone number</span>
        <div className={`${s.field} ${focus ? s.focus : ''} ${done ? (forgiving ? s.okBorder : s.badBorder) : ''}`}>
          {value ? <span className={s.mono}>{value}</span> : <span className={s.placeholder}>Phone number</span>}
          {focus && <i className={s.caret} />}
        </div>
        <div className={`${s.msg} ${done ? s.show : ''} ${forgiving ? s.good : s.bad}`}>
          <Mark ok={forgiving} />
          {forgiving ? 'Looks good' : 'Digits only'}
        </div>
        <button type="button" tabIndex={-1} disabled={!(forgiving && done)} className={s.next}>
          Continue
        </button>
      </div>
    </div>
  );
}

export const Before = () => <Demo forgiving={false} />;
export const After = () => <Demo forgiving />;
