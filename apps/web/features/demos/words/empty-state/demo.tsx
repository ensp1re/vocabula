'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const START = 400; // the cursor starts to move
const STEP = 600; // each move takes 0.6 s
const OUT = 4400;
const RESULT = 2300;
const REST = { x: '88%', y: '130px' };
const BUTTON = { x: '50%', y: '108px' };

// Before: nothing to click, so the cursor looks around the blank area.
const LOST = [
  { t: 400, x: '30%', y: '90px' },
  { t: 1000, x: '70%', y: '70px' },
  { t: 1600, x: '45%', y: '112px' },
];
const DIRECT = [{ t: 400, ...BUTTON }];

const Folder = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </svg>
);

function Demo({ guided }: { guided: boolean }) {
  const { t } = useLoop(LOOP);
  const path = guided ? DIRECT : LOST;
  const at = path.filter((p) => t >= p.t).pop() ?? REST;
  const pressed = guided && t >= START + STEP && t < START + STEP + 250;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.top}>Projects</div>
        {guided ? (
          <div className={s.empty}>
            <span className={s.icon}><Folder /></span>
            <b className={s.msg}>No projects yet</b>
            <span className={s.hint}>Projects you create show up here.</span>
            <button type="button" tabIndex={-1} className={`${s.create} ${pressed ? s.press : ''}`}>
              Create your first project
            </button>
          </div>
        ) : (
          <div className={s.thead}>
            <span>Name</span>
            <span>Owner</span>
            <span>Updated</span>
          </div>
        )}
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
      <div className={`${s.readout} ${t >= RESULT && t < OUT ? s.show : ''} ${guided ? s.good : s.bad}`}>
        {guided ? 'The next step is clear' : 'Now what?'}
      </div>
    </div>
  );
}

export const Before = () => <Demo guided={false} />;
export const After = () => <Demo guided />;
