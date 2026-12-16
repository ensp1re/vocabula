'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const START = 1000;
const END = 3800; // the 400 ms job, slowed down for the demo
const OUT = 5400;

function Demo({ sliced }: { sliced: boolean }) {
  const { t } = useLoop(LOOP);
  const running = t >= START && t < END;
  const done = t >= END && t < OUT;
  const frozen = running && !sliced;
  const job = t < START || t >= OUT ? 0 : Math.min(1, (t - START) / (END - START));
  const bar = sliced ? job : done ? 1 : 0;

  let msg = 'Ready';
  let tone = s.muted;
  if (frozen) [msg, tone] = ['Page frozen', s.bad];
  else if (running) [msg, tone] = ['Working, page still responds', s.good];
  else if (done) [msg, tone] = ['Done', s.good];

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.top}>
          <svg className={s.spin} data-paused={frozen} width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="3" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="12" r="9" className={s.ring} />
            <path d="M12 3a9 9 0 0 1 9 9" className={s.arc} />
          </svg>
          <span className={`${s.msg} ${tone}`}>{msg}</span>
        </div>
        <div className={s.group}>
          <span className={s.label}>Work on the main thread</span>
          <div className={s.strip}>
            <i className={`${s.fill} ${sliced ? s.slices : s.block}`} style={{ width: `${job * 100}%` }} />
          </div>
        </div>
        <div className={s.group}>
          <span className={s.label}>Progress</span>
          <div className={s.strip}>
            <i className={`${s.fill} ${s.progress}`} style={{ width: `${bar * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo sliced={false} />;
export const After = () => <Demo sliced />;
