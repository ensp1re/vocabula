'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const TYPE_AT = 900;
const KEY_MS = 350;
const RESET = 4800;
const DIGITS = '1225';

const mask = (d: string) => (d.length < 2 ? d : `${d.slice(0, 2)} / ${d.slice(2)}`);

function Demo({ masked }: { masked: boolean }) {
  const { t } = useLoop(LOOP);
  const count = t < TYPE_AT || t >= RESET ? 0 : Math.min(4, Math.floor((t - TYPE_AT) / KEY_MS) + 1);
  const digits = DIGITS.slice(0, count);
  const text = masked ? mask(digits) : digits;
  const typing = t >= 500 && t < RESET;
  const done = count === 4;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.title}>Card details</div>
        <div className={s.number}>4242 4242 4242 4242</div>
        <div className={s.row}>
          <div className={s.cell}>
            <span className={s.label}>Expiry date</span>
            <span className={`${s.box} ${typing ? s.focus : ''}`}>
              {text ? (
                <span className={s.text}>{text}</span>
              ) : (
                <span className={s.hint}>{masked ? 'MM / YY' : 'Expiry'}</span>
              )}
              {typing && <span className={s.caret} />}
            </span>
          </div>
          <div className={s.cell}>
            <span className={s.label}>CVC</span>
            <span className={s.box}>
              <span className={s.hint}>CVC</span>
            </span>
          </div>
        </div>
      </div>
      <div className={`${s.read} ${done ? s.show : ''} ${masked ? s.good : s.bad}`}>
        {masked ? 'Clear: 12 / 25' : 'Unclear: 1225'}
      </div>
    </div>
  );
}

export const Before = () => <Demo masked={false} />;
export const After = () => <Demo masked />;
