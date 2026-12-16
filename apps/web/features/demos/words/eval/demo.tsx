'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const TOTAL = 50;
const FILL = 600;
const ROW = 2000;
const ROW_GAP = 600;
const VERDICT = 3800;

// [old score, new score, questions out of the total]
const SCORES = { byHand: [1, 2, 2], eval: [41, 46, 50] } as const;

const BY_HAND = ['Refund policy', 'Reset password'];
const WORSE = ['Cancel my plan', 'Change my email'];

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg className={ok ? s.good : s.bad} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ok ? <path d="M5 12l5 5L20 7" /> : <path d="M6 6l12 12M18 6L6 18" />}
    </svg>
  );
}

function Demo({ ev }: { ev: boolean }) {
  const { t } = useLoop(LOOP);
  const [oldScore, newScore, of] = ev ? SCORES.eval : SCORES.byHand;
  const bars = [
    ['Old prompt', oldScore, s.old],
    ['New prompt', newScore, s.new],
  ] as const;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.bars}>
          {bars.map(([name, score, tone]) => (
            <div key={name} className={s.bar}>
              <span className={s.label}>{name}</span>
              <span className={s.track}>
                <span className={`${s.fill} ${tone}`} style={{ width: `${(score / TOTAL) * 100}%`, transform: `scaleX(${t >= FILL ? 1 : 0})` }} />
              </span>
              <span className={s.value}>{score}/{of}</span>
            </div>
          ))}
        </div>
        <div className={s.head}>{ev ? 'Got worse' : 'Questions tried'}</div>
        <ul className={s.list}>
          {(ev ? WORSE : BY_HAND).map((q, i) => (
            <li key={q} className={s.item} data-on={t >= ROW + i * ROW_GAP}>
              <Mark ok={!ev} />
              <span className={s.q}>{q}</span>
              <span className={ev ? s.bad : s.good}>{ev ? 'now wrong' : 'ok'}</span>
            </li>
          ))}
        </ul>
        <div className={`${s.verdict} ${t >= VERDICT ? s.show : ''} ${ev ? s.good : s.bad}`}>
          {ev ? '+5 overall, 2 got worse' : 'Seems better. No proof.'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo ev={false} />;
export const After = () => <Demo ev />;
