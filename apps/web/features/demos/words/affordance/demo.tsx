'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const START = 400; // the cursor starts to move and the timer starts
const STEP = 600; // each move takes 0.6 s
const OUT = 4400;
const REST = { x: 'calc(100% - 20px)', y: '30px' };
const DOWNLOAD = { x: '50px', y: '76px' };
const LINK = { x: 'calc(100% - 43px)', y: '76px' };

// Before: nothing looks clickable, so the cursor tries other places first.
const HUNT = [
  { t: 400, x: '70px', y: '20px' },
  { t: 1000, x: '130px', y: '39px' },
  { t: 1600, x: '122px', y: '76px' },
  { t: 2200, ...LINK },
  { t: 2800, ...DOWNLOAD },
];
const DIRECT = [{ t: 400, ...DOWNLOAD }];

function Demo({ clear }: { clear: boolean }) {
  const { t } = useLoop(LOOP);
  const path = clear ? DIRECT : HUNT;
  const reached = path[path.length - 1].t + STEP;
  const at = path.filter((p) => t >= p.t).pop() ?? REST;
  const hit = t >= reached && t < OUT;
  const look = (kind: string) => (clear ? kind : '');

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.title}>Q3 report.pdf</div>
        <div className={s.sub}>2.4 MB, edited today</div>
        <div className={s.actions}>
          <button type="button" tabIndex={-1} className={`${s.act} ${s.download} ${look(s.primary)} ${hit ? s.hit : ''}`}>
            Download
          </button>
          <button type="button" tabIndex={-1} className={`${s.act} ${s.share} ${look(s.secondary)}`}>
            Share
          </button>
          <span className={`${s.act} ${s.history} ${look(s.link)}`}>View history</span>
        </div>
        <svg
          className={s.cursor}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden
          style={{
            left: at.x,
            top: at.y,
            opacity: t < OUT ? 1 : 0,
            transition: `left ${t >= START ? STEP : 0}ms ease-in-out, top ${t >= START ? STEP : 0}ms ease-in-out, opacity 0.2s`,
          }}
        >
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.readout} ${hit ? s.show : ''}`}>
        <span>Found Download in</span>
        <b className={clear ? s.good : s.bad}>{((reached - START) / 1000).toFixed(1)} s</b>
      </div>
    </div>
  );
}

export const Before = () => <Demo clear={false} />;
export const After = () => <Demo clear />;
