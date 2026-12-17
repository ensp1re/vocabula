'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
// Lines are fixed, so the text wraps the same way at every stage width.
const LINES = [
  'Water the fern once a week,',
  'and keep it out of direct sun.',
  'Mist the leaves on dry days,',
  'and turn the pot every month',
  'so it grows up straight.',
];

function Demo({ open }: { open: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5200;
  const lh = open ? 18 : 13; // 1.5 and about 1.1 on 12 px text

  return (
    <div className={s.root}>
      <div className={s.text} data-show={show} style={{ lineHeight: `${lh}px` }}>
        {LINES.map((line, i) => (
          <div key={i}>
            {/* Sits on the baseline, so its line and the bracket start exactly there. */}
            <span className={s.base}>
              {i === 0 && (
                <span className={s.gap} style={{ height: lh }}>
                  <span className={s.gapLabel}>{lh} px</span>
                </span>
              )}
            </span>
            {line}
          </div>
        ))}
      </div>
      <div className={`${s.readout} ${open ? s.good : s.bad}`}>{open ? 'Room between the lines' : 'Lines crowd each other'}</div>
    </div>
  );
}

export const Before = () => <Demo open={false} />;
export const After = () => <Demo open />;
