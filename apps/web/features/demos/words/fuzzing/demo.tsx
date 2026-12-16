'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const CRASH = 4200; // After: the fuzzer hits the crash
const TRIED = 3204;
const NAMES = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Linus Torvalds', 'Mary Jackson'];
const WEIRD = ['zq#7', '  ', 'Ünï Çödé', '%s%s%d', "O'Neil;--", '<b>x</b>', 'ÿÿÿ ÿ', '----', 'a b c d e f', 'Ng', 'null', '\\n\\t'];
const LONG = 'A'.repeat(60);

function Mark({ bad }: { bad: boolean }) {
  return (
    <svg className={`${s.mark} ${bad ? s.bad : s.good}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {bad ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 12l5 5L20 7" />}
    </svg>
  );
}

function Demo({ fuzz }: { fuzz: boolean }) {
  const { t } = useLoop(LOOP);
  const crashed = fuzz && t >= CRASH;
  const step = Math.floor(t / 180);
  const rows = NAMES.map((name, i) => {
    if (!fuzz) return { text: name, on: t >= 600 + i * 500, bad: false };
    if (i === 4 && crashed) return { text: LONG, on: true, bad: true };
    return { text: WEIRD[(step * 2 + i * 5) % WEIRD.length], on: true, bad: false };
  });
  const passed = rows.filter((r) => r.on).length;
  const tried = Math.floor((Math.min(t, CRASH) / CRASH) * TRIED);

  const counter = fuzz ? `${tried.toLocaleString('en-US')} inputs tried` : `${passed} of 5 tests pass`;
  const verdictAt = fuzz ? CRASH + 300 : 4200;
  const verdict = fuzz ? 'Crash found: a name with 10,000 letters' : 'All pass, but a crash is hidden';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <code className={s.title}>parseName()</code>
          <span className={s.tag}>{fuzz ? 'Fuzzer' : 'Examples'}</span>
        </div>
        <ul className={s.rows}>
          {rows.map((r, i) => (
            <li key={i} className={s.row}>
              <span className={s.markWrap} data-on={r.on}><Mark bad={r.bad} /></span>
              <code className={`${s.text} ${r.bad ? s.bad : ''}`}>{r.text}</code>
              <span className={`${s.result} ${r.bad ? s.bad : s.good}`} data-on={r.on}>{r.bad ? 'crash' : 'ok'}</span>
            </li>
          ))}
        </ul>
        <div className={s.foot}>
          <span className={`${s.counter} ${!fuzz && passed === 5 ? s.good : s.muted}`}>{counter}</span>
          <span className={`${s.verdict} ${fuzz ? s.good : s.bad}`} data-on={t >= verdictAt}>{verdict}</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo fuzz={false} />;
export const After = () => <Demo fuzz />;
