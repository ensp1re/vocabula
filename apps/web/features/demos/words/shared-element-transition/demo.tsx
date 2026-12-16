'use client';

import type { CSSProperties } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const AIM = 300; // the cursor moves to the tile
const TAP = 1500;
const RESET = 4200;

const SIZE = 64;
const STEP = 72;
const PAD = 10;
const PICK = 1; // the tapped tile
const BIG = 120; // detail image size

const COLORS = [
  ['var(--accent)', 'var(--good)'],
  ['var(--good)', 'var(--mark)'],
  ['var(--mark)', 'var(--bad)'],
  ['var(--bad)', 'var(--accent)'],
  ['var(--accent)', 'var(--ink-2)'],
  ['var(--good)', 'var(--accent)'],
];
const grad = (i: number) => ({ '--a': COLORS[i][0], '--b': COLORS[i][1] }) as CSSProperties;
const spot = (i: number) => ({ left: PAD + (i % 3) * STEP, top: PAD + Math.floor(i / 3) * STEP });

function Demo({ shared }: { shared: boolean }) {
  const { t } = useLoop(LOOP);
  const open = t >= TAP && t < RESET;
  const at = spot(PICK);
  const gridMove = `translate(${at.left}px, ${at.top}px)`;
  const detailMove = `translate(${PAD}px, 18px) scale(${BIG / SIZE})`;

  return (
    <div className={`${s.root} ${shared ? s.smooth : ''}`}>
      <div className={`${s.frame} ${open ? s.open : ''}`}>
        {COLORS.map((_, i) =>
          i === PICK ? null : <div key={i} className={s.tile} style={{ ...grad(i), ...spot(i) }} />,
        )}
        <div className={s.photo} style={{ ...grad(PICK), transform: open ? detailMove : gridMove }} />
        <div className={s.text}>
          <b>Lake</b>
          <i />
          <i />
          <i />
        </div>
        <svg
          className={s.cursor}
          data-in={t >= AIM}
          data-show={t >= AIM && t < TAP + 200}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden
        >
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.cap} ${shared ? s.good : s.bad}`}>{shared ? 'The tile grows into place' : 'Cuts to the detail page'}</div>
    </div>
  );
}

export const Before = () => <Demo shared={false} />;
export const After = () => <Demo shared />;
