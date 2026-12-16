'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const BURST = 800; // client A starts to send 500 requests per second
const SLOW = 1800; // Before: other users start to wait
const DONE = 2600;
const RESET = 5600;

function Demo({ limited }: { limited: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const at = (ms: number) => live && t >= ms;

  const sent = at(BURST) ? 500 : 0;
  const accepted = limited ? Math.min(sent, 10) : sent;
  const slow = !limited && at(SLOW);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.name}>Client A</span>
          <code className={`${s.chip} ${limited && at(BURST) ? s.refuse : ''}`}>{limited && at(BURST) ? '429 Too many requests' : '200 OK'}</code>
        </div>
        <div className={s.meter}>
          <span className={s.label}>Sent</span>
          <div className={s.track}><div className={`${s.fill} ${s.sent}`} style={{ width: `${sent / 5}%` }} /></div>
          <span className={s.value}>{sent}/s</span>
        </div>
        <div className={s.meter}>
          <span className={s.label}>Accepted</span>
          <div className={s.track}><div className={`${s.fill} ${limited ? s.ok : s.sent}`} style={{ width: `${Math.max(accepted / 5, accepted ? 2 : 0)}%` }} /></div>
          <span className={s.value}>{accepted}/s</span>
        </div>
      </div>

      <div className={s.card}>
        <div className={s.head}>
          <span className={s.name}>Client B</span>
          <span className={`${s.time} ${slow ? s.bad : s.good}`}>{slow ? '2400 ms' : '40 ms'}</span>
        </div>
      </div>

      <div className={`${s.result} ${at(DONE) ? s.in : ''} ${limited ? s.good : s.bad}`}>
        {limited ? 'Others stay fast' : 'Everyone is slow'}
      </div>
    </div>
  );
}

export const Before = () => <Demo limited={false} />;
export const After = () => <Demo limited />;
