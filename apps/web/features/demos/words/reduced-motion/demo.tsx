'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const OPEN = 800;
const RESET = 3800;

function Demo({ respects }: { respects: boolean }) {
  const { t } = useLoop(LOOP);
  const open = t >= OPEN && t < RESET;

  return (
    <div className={`${s.root} ${respects ? s.fade : s.zoom} ${open ? s.open : ''}`}>
      <div className={s.setting}>
        <span>Reduce motion</span>
        <span className={s.on}>
          On
          <span className={s.switch}>
            <span className={s.knob} />
          </span>
        </span>
      </div>
      <div className={s.stage}>
        <div className={s.panel}>
          <b>New message</b>
          <i />
          <i />
        </div>
      </div>
      <div className={`${s.cap} ${respects ? s.good : s.bad}`}>{respects ? 'Short fade only' : 'Zooms and slides anyway'}</div>
    </div>
  );
}

export const Before = () => <Demo respects={false} />;
export const After = () => <Demo respects />;
