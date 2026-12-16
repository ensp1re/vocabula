'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const START = 600;
const END = 3600; // comparing is done
const TOTAL = 1000;
const OWN = 24;
const DIFFS: [number, string][] = [
  [212, 'nested list'],
  [487, 'link with ( )'],
  [903, 'table cell'],
];

function Demo({ compare }: { compare: boolean }) {
  const { t } = useLoop(LOOP);
  const p = Math.min(1, Math.max(0, (t - START) / (END - START)));
  const done = t >= END;
  const count = Math.round(p * (compare ? TOTAL : OWN));
  const found = compare ? DIFFS.filter(([n]) => n <= p * TOTAL).length : 0;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.pair}>
          <div className={`${s.side} ${compare ? '' : s.off}`}>
            <code className={s.name}>old v1</code>
            <div className={s.bar}><div className={s.fill} style={{ transform: `scaleX(${compare ? p : 0})` }} /></div>
          </div>
          <div className={s.side}>
            <code className={s.name}>new v2</code>
            <div className={s.bar}><div className={s.fill} style={{ transform: `scaleX(${p})` }} /></div>
          </div>
        </div>
        <div className={`${s.count} ${!compare && done ? s.good : s.muted}`}>
          {compare ? `${count.toLocaleString('en-US')} of 1,000 inputs compared` : `${count} of ${OWN} own tests pass`}
        </div>
        <div className={s.diffs}>
          <span className={s.empty} data-on={!compare}>Old version not used</span>
          {DIFFS.map(([n, what], i) => (
            <div key={n} className={s.diff} data-on={i < found}>
              <code className={s.mono}>input {n}</code>
              <span className={s.what}>{what}</span>
              <span className={`${s.tagBad} ${s.bad}`}>differs</span>
            </div>
          ))}
        </div>
        <div className={s.foot}>
          <span className={`${s.verdict} ${compare ? s.good : s.bad}`} data-on={done}>
            {compare ? '3 differences found' : 'Same bugs in v2 stay unseen'}
          </span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo compare={false} />;
export const After = () => <Demo compare />;
