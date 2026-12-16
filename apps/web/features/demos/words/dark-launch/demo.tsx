'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7200;
const RAMP_START = 600;
const RAMP_END = 4600;
const FOUND = 4800; // After: the team sees the problem

const clamp = (n: number) => Math.min(1, Math.max(0, n));

interface Row { name: string; sub: string; tone: 'live' | 'copy' | 'off'; ms: number | null; errors: number }

function Demo({ dark }: { dark: boolean }) {
  const { t } = useLoop(LOOP);
  const p = clamp((t - RAMP_START) / (RAMP_END - RAMP_START));
  const load = Math.round((200 + 800 * p) / 10) * 10;
  const slow = { ms: Math.round((120 + p * p * 2200) / 10) * 10, errors: Math.round(p * p * 6) };

  const rows: Row[] = dark
    ? [
        { name: 'Old search', sub: 'Users see this', tone: 'live', ms: 120, errors: 0 },
        { name: 'New search', sub: 'Copy of traffic', tone: 'copy', ...slow },
      ]
    : [
        { name: 'Old search', sub: 'Off', tone: 'off', ms: null, errors: 0 },
        { name: 'New search', sub: 'Users see this', tone: 'live', ...slow },
      ];

  let label = dark ? 'Comparing the copy' : 'Switched on for everyone';
  let tone = s.muted;
  if (dark && t >= FOUND) [label, tone] = ['Problem found. No user saw it', s.good];
  else if (!dark && slow.ms >= 1000) [label, tone] = [`Users wait ${(slow.ms / 1000).toFixed(1)} s`, s.bad];

  return (
    <div className={s.root}>
      <div className={s.load}>
        <span>Real traffic</span>
        <span className={s.num}>{load} searches/s</span>
      </div>
      {rows.map((r) => {
        const bad = r.name === 'New search' && r.ms !== null && r.ms >= 1000;
        return (
          <div key={r.name} className={s.row} data-tone={r.tone}>
            <div className={s.top}>
              <div className={s.who}>
                <span className={s.name}>{r.name}</span>
                <span className={s.sub}>{r.sub}</span>
              </div>
              <div className={s.nums}>
                <span className={`${s.ms} ${bad ? s.bad : ''}`}>{r.ms === null ? '-' : `${r.ms} ms`}</span>
                <span className={`${s.err} ${bad ? s.bad : ''}`}>{r.ms === null ? ' ' : `${r.errors}% errors`}</span>
              </div>
            </div>
            <div className={s.track}><i className={s.fill} style={{ width: `${r.ms === null ? 0 : Math.min(100, (r.ms / 2500) * 100)}%` }} data-bad={bad} /></div>
          </div>
        );
      })}
      <div className={`${s.label} ${tone}`}>{label}</div>
    </div>
  );
}

export const Before = () => <Demo dark={false} />;
export const After = () => <Demo dark />;
