'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const FIELDS = [
  { label: 'Name', value: 'Ada Lovelace' },
  { label: 'Email', value: 'ada@mail.com' },
  { label: 'Phone', value: '555 0142' },
];
const ASKED = 1; // the label the reader tries to match to a field

function Demo({ near }: { near: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 1000 && t < 5200;

  return (
    <div className={s.root}>
      <div className={`${s.form} ${near ? s.near : ''}`} data-show={show}>
        {FIELDS.map((f, i) => (
          <div key={f.label} className={s.group}>
            <div className={s.label} data-asked={i === ASKED}>
              {f.label}
            </div>
            {/* Without proximity the label is as close to the field above, so both could be its field. */}
            <div className={s.field} data-guess={i === ASKED || (!near && i === ASKED - 1) ? (near ? 'good' : 'bad') : undefined}>
              {f.value}
            </div>
          </div>
        ))}
      </div>
      <div className={`${s.readout} ${near ? s.good : s.bad}`} data-show={show}>
        {near ? 'Email names the field below it' : 'Email: the field above or below?'}
      </div>
    </div>
  );
}

export const Before = () => <Demo near={false} />;
export const After = () => <Demo near />;
