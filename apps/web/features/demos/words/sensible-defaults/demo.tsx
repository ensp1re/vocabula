'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const FILL_AT = [1200, 2200, 3200, 4200]; // Before: the user fills one field at a time
const RESET = 5800;
const PRESS = 2000; // After: one click is enough

const FIELDS = [
  { label: 'Date', hint: 'Pick a date', value: 'Dec 17' },
  { label: 'Time', hint: 'Pick a time', value: '10:30' },
  { label: 'Length', hint: 'Pick a length', value: '30 min' },
  { label: 'Time zone', hint: 'Pick a zone', value: 'Berlin, UTC+1' },
];

function Demo({ defaults }: { defaults: boolean }) {
  const { t } = useLoop(LOOP);
  const filled = defaults ? 4 : t >= RESET ? 0 : FILL_AT.filter((at) => t >= at).length;
  const ready = filled === 4;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.title}>New meeting</div>
        <div className={s.grid}>
          {FIELDS.map((f, i) => (
            <div key={f.label} className={s.cell}>
              <span className={s.label}>{f.label}</span>
              <span className={`${s.box} ${i < filled ? s.set : ''}`}>{i < filled ? f.value : f.hint}</span>
            </div>
          ))}
        </div>
        <div className={s.foot}>
          <span className={`${s.count} ${ready ? (defaults ? s.good : '') : s.bad}`}>{filled} of 4 set</span>
          <span className={`${s.btn} ${ready ? s.ready : ''} ${defaults && t >= PRESS && t < PRESS + 150 ? s.press : ''}`}>Create</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo defaults={false} />;
export const After = () => <Demo defaults />;
