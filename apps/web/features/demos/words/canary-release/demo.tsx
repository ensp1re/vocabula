'use client';

import type { ReactNode } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7200;
const SEND = 1000; // v2 goes out
const FIRST_ERR = 1800; // Before: first user hits the bug
const ALL_ERR = 5800; // Before: the last user hits it
const CANARY = [12, 37, 54, 71, 95]; // the 5 users who get v2 in After
const CANARY_ERR: [number, number][] = [[37, 2200], [71, 2800]];
const ROLLBACK = 4000;
const DONE = 4800;

const v = (name: string) => <code className={s.mono}>{name}</code>;

function Demo({ canary }: { canary: boolean }) {
  const { t } = useLoop(LOOP);
  const sent = t >= SEND;
  const rolledBack = t >= ROLLBACK;

  // 0 = old version, 1 = new version, 2 = error
  const state = (i: number) => {
    if (!sent) return 0;
    if (canary) {
      if (!CANARY.includes(i) || rolledBack) return 0;
      const err = CANARY_ERR.find(([id]) => id === i);
      return err && t >= err[1] ? 2 : 1;
    }
    // 37 is coprime with 100, so this visits every user once in a mixed order
    const order = (i * 37) % 100;
    const reds = Math.floor(Math.max(0, (t - FIRST_ERR) / (ALL_ERR - FIRST_ERR)) * 100);
    return order < reds ? 2 : 1;
  };

  const dots = Array.from({ length: 100 }, (_, i) => state(i));
  const onV2 = dots.filter((d) => d > 0).length;
  const reds = dots.filter((d) => d === 2).length;
  const pct = canary && rolledBack ? 0 : Math.min(reds * 2, 99);
  const overLimit = canary && pct > 1;

  let label: ReactNode;
  let tone = '';
  if (canary) {
    if (t >= DONE) [label, tone] = [<>5 users saw {v('v2')}, 95 never did</>, s.good];
    else if (rolledBack) [label, tone] = ['Rolled back', s.good];
    else if (sent) label = 'Canary 5%';
    else label = <>All users on {v('v1')}</>;
  } else if (t >= ALL_ERR) [label, tone] = ['100 users hit the bug', s.bad];
  else label = sent ? 'Sent to everyone' : <>All users on {v('v1')}</>;

  return (
    <div className={s.root}>
      <div className={s.legend}>
        <span className={s.key}><i className={`${s.dot} ${s.v1}`} />{v('v1')}</span>
        <span className={s.key}><i className={`${s.dot} ${s.v2}`} />{v('v2')}</span>
        <span className={s.key}><i className={`${s.dot} ${s.err}`} />Error</span>
      </div>

      <div className={s.body}>
        <div className={s.grid}>
          {dots.map((d, i) => (
            <i key={i} className={`${s.dot} ${d === 2 ? s.err : d === 1 ? s.v2 : s.v1}`} />
          ))}
        </div>
        <div className={s.panel}>
          <div className={s.stat}>
            <span className={s.small}>Users on {v('v2')}</span>
            <span className={s.value}>{onV2}</span>
          </div>
          <div className={s.stat}>
            <span className={s.small}>Errors</span>
            <span className={`${s.value} ${overLimit ? s.bad : ''}`}>{pct}%{overLimit && ' > 1%'}</span>
          </div>
        </div>
      </div>

      <div className={`${s.label} ${tone}`}>{label}</div>
    </div>
  );
}

export const Before = () => <Demo canary={false} />;
export const After = () => <Demo canary />;
