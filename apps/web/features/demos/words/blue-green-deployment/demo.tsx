'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7200;
const START = 1000; // Before: the update starts and the site goes down. After: green starts
const BACK_UP = 4600; // Before: the site is back
const READY = 2000; // After: green is ready
const SWITCH = 2800; // After: traffic goes to green
const SWITCH_BACK = 5000; // After: traffic goes back to blue
const DOWN_SECONDS = 40;

type Tone = 'live' | 'idle' | 'down' | 'off';
type Line = 'on' | 'off' | 'down' | 'none';
interface Env { name: string; status: string; tone: Tone; dot?: string }

function Demo({ blueGreen }: { blueGreen: boolean }) {
  const { t } = useLoop(LOOP);

  let envs: [Env, Env];
  let lines: [Line, Line];
  let label: string;

  if (blueGreen) {
    const toGreen = t >= SWITCH && t < SWITCH_BACK;
    const blue: Env = { name: 'Blue', dot: 'var(--accent)', status: toGreen ? 'v1 idle' : 'v1 live', tone: toGreen ? 'idle' : 'live' };
    const green: Env = { name: 'Green', dot: 'var(--good)', ...(
      t < START ? { status: 'Idle', tone: 'idle' as const }
      : t < READY ? { status: 'Starting v2', tone: 'idle' as const }
      : toGreen ? { status: 'v2 live', tone: 'live' as const }
      : { status: t < SWITCH ? 'v2 ready' : 'v2 idle', tone: 'idle' as const }
    ) };
    envs = [blue, green];
    lines = toGreen ? ['off', 'on'] : ['on', 'off'];
    label = t < SWITCH ? 'Site up' : t < SWITCH_BACK ? 'Switched, 0 s down' : 'Switched back, 0 s down';
  } else {
    const down = t >= START && t < BACK_UP;
    const seconds = Math.round(Math.min(1, Math.max(0, (t - START) / (BACK_UP - START))) * DOWN_SECONDS);
    envs = [
      { name: 'Server', dot: 'var(--muted)', status: down ? 'Updating' : t < START ? 'v1 live' : 'v2 live', tone: down ? 'down' : 'live' },
      { name: 'Unused', status: 'No second copy', tone: 'off' },
    ];
    lines = [down ? 'down' : 'on', 'none'];
    label = t < START ? 'Site up' : down ? `Site down ${seconds} s` : `Back up after ${DOWN_SECONDS} s down`;
  }
  const bad = !blueGreen && t >= START;

  return (
    <div className={s.root}>
      <div className={s.diagram}>
        <div className={s.users}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
          </svg>
          Users
        </div>
        <svg className={s.link} viewBox="0 0 100 88" preserveAspectRatio="none" aria-hidden>
          <path className={s.line} data-state={lines[0]} d="M0 44L100 20" vectorEffect="non-scaling-stroke" />
          <path className={s.line} data-state={lines[1]} d="M0 44L100 68" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className={s.envs}>
          {envs.map((e) => (
            <div key={e.name} className={s.env} data-tone={e.tone}>
              <span className={s.name}>
                {e.dot && <i className={s.dot} style={{ background: e.dot }} />}
                {e.name}
              </span>
              <span className={s.status}>{e.status}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`${s.label} ${bad ? s.bad : s.good}`}>{label}</div>
    </div>
  );
}

export const Before = () => <Demo blueGreen={false} />;
export const After = () => <Demo blueGreen />;
