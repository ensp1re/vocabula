'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const GO = 600; // the cursor starts to move
const OUT = 4300;
const START = { x: '60%', y: '83px' }; // in the last field
const FAR = { x: 'calc(100% - 24px)', y: '20px', ms: 1400 }; // the small link in the corner
const NEAR = { x: '50%', y: '122px', ms: 400 }; // the big button under the field

function Demo({ big }: { big: boolean }) {
  const { t } = useLoop(LOOP);
  const goal = big ? NEAR : FAR;
  const moving = t >= GO;
  const hit = t >= GO + goal.ms && t < OUT;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.title}>Edit profile</span>
          {!big && <span className={`${s.link} ${hit ? s.hit : ''}`}>Save</span>}
        </div>
        <div className={s.field}>Maya Chen</div>
        <div className={s.field}>maya@site.com</div>
        <div className={s.foot}>
          {big && (
            <button type="button" tabIndex={-1} className={`${s.save} ${hit ? s.hit : ''}`}>
              Save
            </button>
          )}
        </div>
        <svg
          className={s.cursor}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden
          style={{
            left: moving ? goal.x : START.x,
            top: moving ? goal.y : START.y,
            opacity: t < OUT ? 1 : 0,
            transition: `left ${moving ? goal.ms : 0}ms ease-in-out, top ${moving ? goal.ms : 0}ms ease-in-out, opacity 0.2s`,
          }}
        >
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.readout} ${hit ? s.show : ''}`}>
        <span>Time to Save</span>
        <b className={big ? s.good : s.bad}>{(goal.ms / 1000).toFixed(1)} s</b>
      </div>
    </div>
  );
}

export const Before = () => <Demo big={false} />;
export const After = () => <Demo big />;
