'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const EXAMPLES = ['split(90, 3)', 'split(100, 4)', 'split(60, 2)'];
const EXAMPLE_AT = [500, 1300, 2100];
const PASSED_AT = 3000;
// After: random runs, then the failure, two shrink steps, then the result.
const RUN_AT = 500;
const FAIL_AT = 2500;
const SHRINK = [
  { at: 3300, text: 'split(1.00, 3) → 0.99', tag: 'Shrinking, step 1 of 2' },
  { at: 4100, text: 'split(0.01, 2) → 0.00', tag: 'Shrinking, step 2 of 2' },
];
const SMALLEST_AT = 4600;
const RESULT_AT = 5000;

function Mark({ kind }: { kind: 'ok' | 'bad' | 'idle' }) {
  return (
    <svg className={`${s.mark} ${s[kind]}`} width="12" height="12" viewBox="0 0 24 24" aria-hidden>
      {kind === 'ok' && <path d="M20 6 9 17l-5-5" />}
      {kind === 'bad' && <path d="M18 6 6 18M6 6l12 12" />}
      {kind === 'idle' && <circle cx="12" cy="12" r="3" />}
    </svg>
  );
}

function randomRun(t: number) {
  const p = Math.min(1, (t - RUN_AT) / (FAIL_AT - RUN_AT));
  const run = 1 + Math.floor(p * 213);
  const h = Math.imul(run, 2654435761) >>> 0;
  const total = (1 + (h % 99900) / 100).toFixed(2);
  return `run ${run}: split(${total}, ${2 + ((h >>> 12) % 8)})`;
}

function Examples({ t }: { t: number }) {
  const done = t >= PASSED_AT;
  return (
    <>
      <div className={s.body}>
        <div className={s.label}>Examples picked by hand</div>
        {EXAMPLES.map((e, i) => (
          <div key={e} className={s.row} data-on={t >= EXAMPLE_AT[i]}>
            <Mark kind="ok" />
            <code>{e}</code>
          </div>
        ))}
      </div>
      <div className={`${s.result} ${done ? s.good : ''}`}>{done ? <><Mark kind="ok" />3 passed</> : 'Running'}</div>
    </>
  );
}

function Property({ t }: { t: number }) {
  const shrink = SHRINK.filter((x) => t >= x.at).at(-1);
  const failed = t >= FAIL_AT;
  const smallest = t >= SMALLEST_AT;
  const text = shrink?.text ?? (failed ? 'split(100.00, 3) → 99.99' : t >= RUN_AT ? randomRun(t) : 'ready');
  const tag = smallest ? 'Smallest failing input' : shrink?.tag ?? (failed ? 'Found a failing input' : t >= RUN_AT ? 'Trying random inputs' : '');
  const done = t >= RESULT_AT;
  return (
    <>
      <div className={s.body}>
        <div className={s.label}>Rule: parts add up to the total</div>
        <div className={`${s.row} ${s.run} ${failed ? s.failed : ''}`} data-on>
          <Mark kind={failed ? 'bad' : 'idle'} />
          <code>{text}</code>
        </div>
        <div className={s.tag}>{tag}</div>
      </div>
      <div className={`${s.result} ${done ? s.bad : ''}`}>{done ? <><Mark kind="bad" />Failed after 214 runs</> : 'Running'}</div>
    </>
  );
}

function Demo({ property }: { property: boolean }) {
  const { t } = useLoop(LOOP);
  return (
    <div className={s.root}>
      <div className={s.panel}>{property ? <Property t={t} /> : <Examples t={t} />}</div>
    </div>
  );
}

export const Before = () => <Demo property={false} />;
export const After = () => <Demo property />;
