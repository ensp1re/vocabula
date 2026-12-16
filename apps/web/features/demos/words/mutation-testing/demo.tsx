'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 8000;
const COVERAGE_AT = 300;
const PASSED_AT = 900;
const NEW_TEST_AT = 4500;
const SUMMARY_AT = 6000;

type State = 'run' | 'survived' | 'killed';
// Each mutant: the changed token, and when its state changes.
const MUTANTS: { from: string; to: string; steps: [number, State][] }[] = [
  { from: '>=', to: '>', steps: [[1200, 'run'], [1700, 'survived'], [5000, 'run'], [5500, 'killed']] },
  { from: '18', to: '17', steps: [[2200, 'run'], [2700, 'killed']] },
  { from: 'allow()', to: '', steps: [[3200, 'run'], [3700, 'killed']] },
];
// While a mutant runs (and briefly after), its token shows in the code line.
const SHOWN: [number, number][][] = [
  [[1200, 2000], [5000, 5500]],
  [[2200, 3000]],
  [[3200, 4000]],
];

const stateAt = (steps: [number, State][], t: number) => steps.filter(([at]) => t >= at).at(-1)?.[1];
const shownAt = (i: number, t: number) => SHOWN[i].some(([a, b]) => t >= a && t < b);

function Token({ i, from, mutate, t }: { i: number; from: string; mutate: boolean; t: number }) {
  const on = mutate && shownAt(i, t);
  return (
    <span className={on ? s.changed : undefined} style={{ display: 'inline-block', minWidth: `${from.length}ch` }}>
      {on ? MUTANTS[i].to : from}
    </span>
  );
}

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg className={`${s.mark} ${ok ? s.ok : s.bad}`} width="12" height="12" viewBox="0 0 24 24" aria-hidden>
      <path d={ok ? 'M20 6 9 17l-5-5' : 'M18 6 6 18M6 6l12 12'} />
    </svg>
  );
}

function Demo({ mutation }: { mutation: boolean }) {
  const { t } = useLoop(LOOP);
  const passed = mutation && t >= NEW_TEST_AT ? 5 : 4;

  return (
    <div className={s.root}>
      <div className={s.panel}>
        <div className={s.body}>
          <code className={s.code}>
            if (age <Token i={0} from=">=" mutate={mutation} t={t} /> <Token i={1} from="18" mutate={mutation} t={t} />){' '}
            <Token i={2} from="allow()" mutate={mutation} t={t} />
          </code>
          <div className={s.cov}>
            <span>Coverage 100%</span>
            <div className={s.track}>
              <div className={s.fill} data-on={t >= COVERAGE_AT} />
            </div>
          </div>
          {mutation && (
            <div className={s.list}>
              {MUTANTS.map((m, i) => {
                const st = stateAt(m.steps, t);
                return (
                  <div key={m.from} className={`${s.mutant} ${(st && s[st]) || ''}`} data-on={!!st}>
                    <code>
                      {m.from} to {m.to || 'nothing'}
                    </code>
                    <span>{st === 'run' ? 'running' : st}</span>
                  </div>
                );
              })}
              <div className={s.newTest} data-on={t >= NEW_TEST_AT}>
                New test: age 18 is allowed
              </div>
            </div>
          )}
        </div>
        <div className={`${s.result} ${t >= PASSED_AT ? s.good : ''}`}>
          {t >= PASSED_AT ? (
            <>
              <Mark ok />
              <span className={s.num}>{passed} passed</span>
              {mutation && <span className={s.summary} data-on={t >= SUMMARY_AT}>3 of 3 killed</span>}
            </>
          ) : (
            'Running'
          )}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo mutation={false} />;
export const After = () => <Demo mutation />;
