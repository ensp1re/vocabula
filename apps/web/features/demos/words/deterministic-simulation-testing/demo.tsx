'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const RUNS = 14;
const FAIL = 9; // the one run that fails
const SCAN = 500;
const STEP = 160;
const SCAN_END = SCAN + RUNS * STEP;
const REPLAY = 3500;
const REPLAY_STEP = 400;
const VERDICT = 5200;

function Demo({ sim }: { sim: boolean }) {
  const { t } = useLoop(LOOP);
  const scanned = t >= SCAN_END;

  let status = 'Running tests';
  let tone = s.muted;
  if (scanned) [status, tone] = [sim ? 'Failed at seed 4821' : 'Failed 1 run in 1,000', s.bad];

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.row}>
          <span className={s.label}>{sim ? 'Seeds' : 'Runs'}</span>
          <span className={`${s.status} ${tone}`}>{status}</span>
        </div>
        <div className={s.grid}>
          {Array.from({ length: RUNS }, (_, i) => {
            const done = t >= SCAN + i * STEP;
            return <span key={i} className={`${s.cell} ${done ? (i === FAIL ? s.fail : s.pass) : ''}`} />;
          })}
        </div>
        <div className={`${s.row} ${s.replay}`}>
          <span className={s.label}>{sim ? 'Replay seed 4821' : 'Run it again'}</span>
          <span className={s.dots}>
            {[0, 1, 2].map((j) => {
              const done = t >= REPLAY + j * REPLAY_STEP;
              return <span key={j} className={`${s.dot} ${done ? (sim ? s.fail : s.pass) : ''}`} />;
            })}
          </span>
        </div>
        <div className={`${s.verdict} ${t >= VERDICT ? s.show : ''} ${sim ? s.good : s.bad}`}>
          {sim ? 'Same failure every time' : 'Cannot repeat it'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo sim={false} />;
export const After = () => <Demo sim />;
