'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6500;
const CHAR = 110; // ms per typed letter
const SUBMIT = 3600;
const RESET = 5900;

// start: when typing starts. blur: when the user leaves the field.
const FIELDS = [
  { name: 'Name', value: 'Maya', start: 300, blur: 900, ok: true, msg: 'Looks good' },
  { name: 'Email', value: 'maya@site', start: 1000, blur: 2150, ok: false, msg: 'Add a domain, like .com' },
  { name: 'Password', value: '•••', start: 2300, blur: 2900, ok: false, msg: 'Use 8 or more characters' },
];

const Mark = ({ ok }: { ok: boolean }) => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={ok ? 'M5 12.5l4.5 4.5L19 7' : 'M6 6l12 12M18 6L6 18'} />
  </svg>
);

function Demo({ inline }: { inline: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.top}>
          <span className={`${s.title} ${inline || t < SUBMIT || !live ? '' : s.gone}`}>Sign up</span>
          {!inline && <span className={`${s.banner} ${t >= SUBMIT && live ? s.show : ''}`}>2 errors: email and password</span>}
        </div>
        {FIELDS.map((f) => {
          const shown = live ? f.value.slice(0, Math.max(0, Math.floor((t - f.start) / CHAR))) : '';
          const focus = live && t >= f.start && t < f.blur;
          const checked = inline && live && t >= f.blur;
          return (
            <div key={f.name} className={s.group}>
              <div className={`${s.field} ${focus ? s.focus : ''} ${checked ? (f.ok ? s.okBorder : s.badBorder) : ''}`}>
                {shown ? <span>{shown}</span> : <span className={s.placeholder}>{f.name}</span>}
                {focus && <i className={s.caret} />}
              </div>
              <div className={`${s.msg} ${checked ? s.show : ''} ${f.ok ? s.good : s.bad}`}>
                <Mark ok={f.ok} />
                {f.msg}
              </div>
            </div>
          );
        })}
        <button type="button" tabIndex={-1} className={`${s.submit} ${live && t >= SUBMIT && t < SUBMIT + 150 ? s.press : ''}`}>
          Create account
        </button>
      </div>
    </div>
  );
}

export const Before = () => <Demo inline={false} />;
export const After = () => <Demo inline />;
