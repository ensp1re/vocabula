'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6500;
const RESULT_AT = 3100;
const TAX = ['Tax 8%', '$4.00'];
// [name, price, ms when the line shows]. The tax line is missing from the new output.
const LINES: [string, string, number][] = [
  ['Pasta', '$30.00', 300],
  ['Salad', '$12.00', 550],
  ['Drinks', '$8.00', 800],
  ['Subtotal', '$50.00', 1050],
  ['Total', '$54.00', 1300],
];
const TAX_AT = 2300;

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg className={`${s.mark} ${ok ? s.ok : s.bad}`} width="12" height="12" viewBox="0 0 24 24" aria-hidden>
      <path d={ok ? 'M20 6 9 17l-5-5' : 'M18 6 6 18M6 6l12 12'} />
    </svg>
  );
}

function Demo({ golden }: { golden: boolean }) {
  const { t } = useLoop(LOOP);
  const done = t >= RESULT_AT;
  const lines: [string, string, number, string?][] = golden
    ? [...LINES.slice(0, 4), [TAX[0], TAX[1], TAX_AT, '-'], LINES[4]]
    : LINES;

  return (
    <div className={s.root}>
      <div className={s.panel}>
        <div className={s.body}>
          <div className={s.label}>{golden ? 'New output vs golden file' : 'New receipt output'}</div>
          <div className={s.receipt}>
            {lines.map(([name, price, at, sign]) => (
              <div
                key={name}
                className={`${s.line} ${sign ? s.removed : golden ? s.dim : ''}`}
                data-on={t >= at}
              >
                <span className={s.gutter}>{sign ?? ''}</span>
                <span>{name}</span>
                <span>{price}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={`${s.result} ${done ? (golden ? s.bad : s.good) : ''}`}>
          {!done ? 'Running' : golden ? <><Mark ok={false} />1 line changed, failed</> : <><Mark ok />Renders without error, 1 passed</>}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo golden={false} />;
export const After = () => <Demo golden />;
