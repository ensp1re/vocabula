'use client';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

type Kind = 'wait' | 'sync' | 'done' | 'fail';
type Row = [Kind, string];
const FILES = ['photo.jpg', 'notes.pdf', 'video.mp4', 'logo.png'];
const LOOP = 6000;
const WAIT: Row = ['wait', 'Waiting…'];
const SYNC: Row = ['sync', 'Syncing…'];
const DONE: Row = ['done', 'Synced'];

// One shared clock (Date.now) keeps Before and After in step.
function rows(t: number, timeout: boolean): Row[] {
  const first = t < 1000 ? SYNC : DONE;
  if (!timeout) return [first, t < 1000 ? WAIT : SYNC, WAIT, WAIT]; // item 2 hangs, the rest wait forever
  return [
    first,
    t < 1000 ? WAIT : t < 2800 ? SYNC : t < 4600 ? ['fail', 'Timed out'] : t < 5400 ? ['sync', 'Retrying…'] : DONE,
    t < 2800 ? WAIT : t < 3700 ? SYNC : DONE,
    t < 3700 ? WAIT : t < 4600 ? SYNC : DONE,
  ];
}

function Queue({ timeout }: { timeout: boolean }) {
  const { t } = useLoop(LOOP);
  const list = rows(t, timeout);
  const done = list.filter(([k]) => k === 'done').length;
  const stuck = !timeout && t >= 1000;
  return (
    <div className={s.root}>
      <div className={s.head}>Sync queue</div>
      <ul className={s.list}>
        {list.map(([kind, label], i) => (
          <li key={FILES[i]} className={`${s.row} ${s[kind]}`}>
            <span className={s.icon}>
              {kind === 'done' ? '✓' : kind === 'fail' ? '!' : <i className={s.spin} />}
            </span>
            <span className={s.name}>{FILES[i]}</span>
            <span className={s.label}>{label}</span>
            {kind === 'fail' && <b className={s.retry}>Retry</b>}
          </li>
        ))}
      </ul>
      <div className={`${s.foot} ${stuck ? s.bad : done === 4 ? s.good : ''}`}>
        {done} of 4 synced{stuck ? `, stuck for ${Math.floor((t - 1000) / 1000)}s` : ''}
      </div>
    </div>
  );
}

export const Before = () => <Queue timeout={false} />;
export const After = () => <Queue timeout />;
