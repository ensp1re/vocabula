'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const START = 400; // the cursor starts to move and the timer starts
const STEP = 600; // each move takes 0.6 s
const OUT = 4400;
const REST = { x: '50%', y: '100%' };

const MANY = ['Open', 'Copy link', 'Rename', 'Duplicate', 'Move', 'Archive', 'Share', 'Export', 'Print', 'Download', 'Comment', 'Pin', 'Star', 'Delete'];
const FEW = ['Share', 'Edit', 'Move', 'More'];

// The cursor reads the list before it picks Share. Share is item 6 in Before and item 0 in After.
const WANDER = [
  { t: 400, x: '75%', y: '11%' },
  { t: 1000, x: '25%', y: '79%' },
  { t: 1600, x: '75%', y: '64%' },
  { t: 2200, x: '75%', y: '36%' },
  { t: 2800, x: '25%', y: '50%' },
];
const DIRECT = [{ t: 400, x: '40%', y: '12.5%' }];

const Chevron = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

function Demo({ few }: { few: boolean }) {
  const { t } = useLoop(LOOP);
  const items = few ? FEW : MANY;
  const target = few ? 0 : 6;
  const path = few ? DIRECT : WANDER;
  const reached = path[path.length - 1].t + STEP;
  const at = path.filter((p) => t >= p.t).pop() ?? REST;
  const done = t >= reached && t < OUT;

  return (
    <div className={s.root}>
      <div className={s.menu}>
        <div className={`${s.list} ${few ? s.few : s.many}`}>
          {items.map((name, i) => (
            <div key={name} className={`${s.item} ${few && i === 0 ? s.first : ''} ${done && i === target ? s.hit : ''}`}>
              {name}
              {few && i === 3 && <Chevron />}
            </div>
          ))}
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
      </div>
      <div className={`${s.readout} ${done ? s.show : ''}`}>
        <span>Time to choose</span>
        <b className={few ? s.good : s.bad}>{((reached - START) / 1000).toFixed(1)} s</b>
      </div>
    </div>
  );
}

export const Before = () => <Demo few={false} />;
export const After = () => <Demo few />;
