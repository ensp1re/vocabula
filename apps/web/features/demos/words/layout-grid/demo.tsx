'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const COLS = 12;
const MARGIN = 10;
const GUTTER = 4;
const COL = `((100% - ${2 * MARGIN + (COLS - 1) * GUTTER}px) / ${COLS})`;

// A block that covers n columns, starting at column `start` (0 is the first).
const span = (start: number, n: number) => ({
  left: `calc(${MARGIN}px + ${start} * (${COL} + ${GUTTER}px))`,
  width: `calc(${n} * ${COL} + ${(n - 1) * GUTTER}px)`,
});

// The same blocks, placed two ways. Before: each edge picked by eye.
const BLOCKS = [
  { id: 'nav', cls: 'nav', before: { left: '3%', width: '91%' }, after: span(0, 12) },
  { id: 'hero', cls: 'hero', before: { left: '7%', width: '52%' }, after: span(0, 8) },
  { id: 'image', cls: 'image', before: { left: '63%', width: '32%' }, after: span(8, 4) },
  { id: 'card1', cls: 'card', before: { left: '4%', width: '27%' }, after: span(0, 4) },
  { id: 'card2', cls: 'card', before: { left: '35%', width: '23%' }, after: span(4, 4) },
  { id: 'card3', cls: 'card', before: { left: '61%', width: '36%' }, after: span(8, 4) },
];

function Demo({ grid }: { grid: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5400;

  return (
    <div className={s.root}>
      <div className={s.page}>
        {BLOCKS.map((b) => (
          <div key={b.id} className={`${s.block} ${s[b.cls]}`} style={grid ? b.after : b.before}>
            {b.cls === 'hero' && (
              <>
                <span className={s.line} />
                <span className={s.line} />
                <span className={s.small} />
                <span className={s.pill} />
              </>
            )}
            {b.cls === 'card' && <span className={s.small} />}
          </div>
        ))}
        {Array.from({ length: COLS }, (_, i) => (
          <span key={i} className={s.col} data-show={show} style={{ ...span(i, 1), transitionDelay: `${i * 40}ms` }} />
        ))}
      </div>
      <div className={`${s.readout} ${grid ? s.good : s.bad}`}>
        {grid ? 'Every edge sits on a column' : 'Edges land anywhere'}
      </div>
    </div>
  );
}

export const Before = () => <Demo grid={false} />;
export const After = () => <Demo grid />;
