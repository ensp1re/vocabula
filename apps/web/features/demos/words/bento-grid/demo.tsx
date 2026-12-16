'use client';

import type { ReactNode } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const STEP = 180; // tiles appear one after another
const OUT = 4800;

const icon = (d: ReactNode) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);

const features: { name: string; icon: ReactNode; cls: string; sub?: string }[] = [
  {
    name: 'Fast sync',
    sub: 'Edits show up in under 1 second',
    cls: 'main',
    icon: icon(<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />),
  },
  {
    name: 'Search',
    cls: 'b',
    icon: icon(
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>,
    ),
  },
  {
    name: 'Teams',
    cls: 'c',
    icon: icon(
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>,
    ),
  },
  {
    name: 'Private',
    cls: 'd',
    icon: icon(
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </>,
    ),
  },
  {
    name: 'Export',
    cls: 'e',
    icon: icon(<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />),
  },
];

function Demo({ bento }: { bento: boolean }) {
  const { t } = useLoop(LOOP);

  return (
    <div className={s.root}>
      <div className={bento ? s.bento : s.list}>
        {features.map((f, i) => {
          const on = t >= 300 + i * STEP && t < OUT;
          const big = bento && f.cls === 'main';
          return (
            <div key={f.name} className={`${s.tile} ${bento ? s[f.cls] : ''} ${big ? s.big : ''} ${on ? s.on : ''}`}>
              <span className={s.icon}>{f.icon}</span>
              <span className={s.label}>
                <span className={s.name}>{f.name}</span>
                {big && f.sub && <span className={s.sub}>{f.sub}</span>}
              </span>
            </div>
          );
        })}
      </div>
      <div className={`${s.note} ${bento ? s.good : s.bad}`}>{bento ? 'The main feature stands out' : 'No clear first feature'}</div>
    </div>
  );
}

export const Before = () => <Demo bento={false} />;
export const After = () => <Demo bento />;
