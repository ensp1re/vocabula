'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
// letter-spacing in em. Only these values change between Before and After.
const ROWS = [
  { id: 'label', text: 'New in store', after: 0.12 },
  { id: 'heading', text: 'Fresh bread', after: -0.02 },
  { id: 'body', text: 'Baked every morning at 6.', after: 0 },
];

function Demo({ tracked }: { tracked: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5400;

  return (
    <div className={s.root}>
      <div className={s.card}>
        {ROWS.map((r, i) => {
          const ls = tracked ? r.after : 0;
          return (
            <div key={r.id} className={s.row}>
              <span className={s[r.id]} style={{ letterSpacing: `${ls}em` }}>
                {r.text}
              </span>
              <span className={s.value} data-show={show} style={{ transitionDelay: `${i * 150}ms` }}>
                {ls === 0 ? '0' : `${ls > 0 ? '+' : ''}${ls}em`}
              </span>
            </div>
          );
        })}
      </div>
      <div className={`${s.readout} ${tracked ? s.good : s.bad}`}>
        {tracked ? 'Each line spaced for its size' : 'Caps cramped, heading loose'}
      </div>
    </div>
  );
}

export const Before = () => <Demo tracked={false} />;
export const After = () => <Demo tracked />;
