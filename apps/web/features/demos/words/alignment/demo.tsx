'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const EDGE = 14;
// Left edge of each row in px. Before: each row is placed by itself.
const RAGGED = [46, 14, 26, 64];
const ROWS = [
  { cls: 'title', text: 'Team lunch' },
  { cls: 'meta', text: 'Friday, 12:30' },
  { cls: 'meta', text: 'Cafe Nord, 2nd floor' },
  { cls: 'btn', text: 'Join' },
];

function Demo({ aligned }: { aligned: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5400;

  return (
    <div className={s.root}>
      <div className={s.card} data-ok={aligned}>
        {ROWS.map((r, i) => {
          const x = aligned ? EDGE : RAGGED[i];
          return (
            <div key={r.text} className={s.row} style={{ paddingLeft: x }}>
              {/* The guides overlap the gap between rows, so shared edges join into one line. */}
              <span className={s.guide} data-show={show} style={{ left: x - 6, transitionDelay: `${i * 120}ms` }} />
              <span className={s[r.cls]}>{r.text}</span>
            </div>
          );
        })}
      </div>
      <div className={`${s.readout} ${aligned ? s.good : s.bad}`}>
        {aligned ? 'One shared left edge' : 'Four different left edges'}
      </div>
    </div>
  );
}

export const Before = () => <Demo aligned={false} />;
export const After = () => <Demo aligned />;
