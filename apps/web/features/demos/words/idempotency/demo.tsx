'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const SEND = 800;
const FIRST_CHARGE = 1400; // the server charges the card, but the answer is lost
const TIMEOUT = 2000;
const RETRY = 2800;
const SECOND_CHARGE = 3400;
const DONE = 3800;
const RESET = 5600;

function Demo({ keyed }: { keyed: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const at = (ms: number) => live && t >= ms;

  const first = at(TIMEOUT) ? 'Timed out' : 'Sending';
  const retry = at(DONE) ? (keyed ? 'Saved result' : 'Charged again') : 'Sending';
  const retryTone = at(DONE) ? (keyed ? s.good : s.bad) : s.muted;

  return (
    <div className={s.root}>
      <div className={s.panel}>
        <div className={`${s.row} ${at(SEND) ? s.in : ''}`}>
          <span className={s.name}>Pay $40</span>
          <code className={s.key}>{keyed ? 'key a7f3' : 'no key'}</code>
          <span className={`${s.status} ${at(TIMEOUT) ? s.bad : s.muted}`}>{first}</span>
        </div>
        <div className={`${s.row} ${at(RETRY) ? s.in : ''}`}>
          <span className={s.name}>Retry</span>
          <code className={s.key}>{keyed ? 'key a7f3' : 'no key'}</code>
          <span className={`${s.status} ${retryTone}`}>{retry}</span>
        </div>
      </div>

      <div className={s.ledger}>
        <div className={s.head}>Charges</div>
        <div className={`${s.charge} ${at(FIRST_CHARGE) ? s.in : ''}`}>Charged $40</div>
        <div className={`${s.charge} ${!keyed && at(SECOND_CHARGE) ? `${s.in} ${s.bad}` : ''}`}>Charged $40</div>
      </div>

      <div className={`${s.result} ${at(DONE) ? s.in : ''} ${keyed ? s.good : s.bad}`}>
        {keyed ? 'Charged once' : 'Charged twice'}
      </div>
    </div>
  );
}

export const Before = () => <Demo keyed={false} />;
export const After = () => <Demo keyed />;
