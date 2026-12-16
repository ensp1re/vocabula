'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const START = 800;
const END = 4800;
const TOTAL = 10000;
const ROW = 20;
const SEE = 6; // rows you can see
const EXTRA = 3; // rows kept above and below
const LAST = 5000;

function Demo({ virtual }: { virtual: boolean }) {
  const { t } = useLoop(LOOP);
  const p = Math.min(1, Math.max(0, (t - START) / (END - START)));
  // Before: the scroll catches and jumps. After: it follows the finger.
  const at = EXTRA + (virtual ? p : Math.floor(p * 8) / 8) * LAST; // rows above the first one are the extra rows
  const first = Math.floor(at);
  const shift = (at - first) * ROW;
  const rows = Array.from({ length: SEE + 2 * EXTRA }, (_, i) => first - EXTRA + i);
  const inPage = virtual ? SEE + 2 * EXTRA : TOTAL;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.body}>
          <div className={s.view}>
            <div className={s.rows} style={{ transform: `translateY(${-shift - EXTRA * ROW}px)` }}>
              {rows.map((n) => (
                <div key={n} className={s.row}>
                  <span className={s.avatar} />
                  <span className={s.name}>Message {(n - EXTRA + 1).toLocaleString('en-US')}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={s.page} title="Rows in the page">
            <i
              className={`${s.exists} ${virtual ? s.few : s.all}`}
              style={virtual ? { height: 12, top: `calc(${(at - EXTRA) / TOTAL} * (100% - 12px))` } : undefined}
             
            />
          </div>
        </div>
        <div className={s.foot}>
          <span className={s.label}>Rows in page</span>
          <span className={`${s.count} ${virtual ? s.good : s.bad}`}>{inPage.toLocaleString('en-US')}</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo virtual={false} />;
export const After = () => <Demo virtual />;
