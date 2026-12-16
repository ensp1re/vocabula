'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const BUILD = 600; // both machines start
const HASHED = 1800; // the hashes show
const COMPARE = 2600; // the result shows

const HASH = '9c1e47ab';

function Demo({ reproducible }: { reproducible: boolean }) {
  const { t } = useLoop(LOOP);
  const machines = [
    { name: 'Machine A', time: reproducible ? 'fixed' : '10:42:07', pkg: '1.2.4', hash: HASH },
    { name: 'Machine B', time: reproducible ? 'fixed' : '10:42:51', pkg: reproducible ? '1.2.4' : '1.2.9', hash: reproducible ? HASH : '5d08b2f3' },
  ];
  const progress = Math.min(1, Math.max(0, (t - BUILD) / (HASHED - BUILD)));
  const hashed = t >= HASHED;
  const compared = t >= COMPARE;
  const tone = reproducible ? s.good : s.bad;

  return (
    <div className={s.root}>
      <div className={s.commit}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M2 12h6M16 12h6" />
        </svg>
        Same commit <code className={s.mono}>4f2a9c1</code>
      </div>

      <div className={s.machines}>
        {machines.map((m, i) => (
          <div key={m.name} className={s.card}>
            <div className={s.title}>{m.name}</div>
            <div className={s.row}>
              <span>Time</span>
              <code className={`${s.mono} ${compared && !reproducible ? s.bad : ''}`}>{m.time}</code>
            </div>
            <div className={s.row}>
              <span>Package</span>
              <code className={`${s.mono} ${compared && !reproducible ? s.bad : ''}`}>{m.pkg}</code>
            </div>
            <div className={s.track}><i className={s.fill} style={{ width: `${progress * 100}%` }} /></div>
            <div className={s.row}>
              <span>Hash</span>
              <code className={`${s.mono} ${s.hash} ${hashed ? '' : s.wait} ${compared ? tone : ''}`}>{hashed ? m.hash : '--------'}</code>
            </div>
            {i === 0 && (
              <svg className={`${s.compare} ${tone}`} data-show={compared} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                <path d="M5 9h14M5 15h14" />
                {!reproducible && <path d="M8 21L16 3" />}
              </svg>
            )}
          </div>
        ))}
      </div>

      <div className={s.result} data-show={compared}>
        <div className={`${s.head} ${tone}`}>{reproducible ? 'Same hash on both' : 'Hashes differ'}</div>
        <div className={s.sub}>{reproducible ? 'Anyone can check what shipped' : 'Cannot prove what shipped'}</div>
      </div>
    </div>
  );
}

export const Before = () => <Demo reproducible={false} />;
export const After = () => <Demo reproducible />;
