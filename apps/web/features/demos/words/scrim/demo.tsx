'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const PAN = 18; // px the photo drifts each way

function Demo({ scrim }: { scrim: boolean }) {
  const { t } = useLoop(LOOP);
  const x = Math.sin((t / LOOP) * Math.PI * 2) * PAN;

  return (
    <div className={s.root}>
      <div className={s.frame} data-scheme="light">
        <div className={s.photo} style={{ transform: `translateX(${x}px)` }}>
          <span className={s.sun} />
          <span className={`${s.cloud} ${s.cloudA}`} />
          <span className={`${s.cloud} ${s.cloudB}`} />
          <span className={`${s.peak} ${s.peakBack}`} />
          <span className={`${s.peak} ${s.peakFront}`} />
        </div>
        {scrim && <div className={s.scrim} />}
        <div className={s.text}>
          <div className={s.title}>Summer in the Alps</div>
          <div className={s.sub}>Book before June 30</div>
        </div>
      </div>
      <div className={`${s.note} ${scrim ? s.good : s.bad}`}>{scrim ? 'The text stays readable' : 'Parts of the text vanish'}</div>
    </div>
  );
}

export const Before = () => <Demo scrim={false} />;
export const After = () => <Demo scrim />;
