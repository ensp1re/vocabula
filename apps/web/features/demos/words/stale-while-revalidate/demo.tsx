'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const FETCH_START = 200;
const FETCH_END = 1800; // the request takes 1.6 s on both sides
const RESET = 5000;

const OLD = [
  { from: 'Lena', subject: 'Invoice for May' },
  { from: 'Omar', subject: 'Lunch on Friday?' },
  { from: 'Priya', subject: 'Design review notes' },
];
const NEW = { from: 'Sam', subject: 'Build passed' };

function Row({ from, subject }: { from: string; subject: string }) {
  return (
    <div className={s.row}>
      <span className={s.avatar}>{from[0]}</span>
      <div className={s.text}>
        <div className={s.from}>{from}</div>
        <div className={s.subject}>{subject}</div>
      </div>
    </div>
  );
}

function Demo({ stale }: { stale: boolean }) {
  const { t } = useLoop(LOOP);
  const fetching = t >= FETCH_START && t < FETCH_END;
  const fresh = t >= FETCH_END && t < RESET;
  const spinner = !stale && (t < FETCH_END || t >= RESET);

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <span className={s.title}>Inbox</span>
          <span className={`${s.hint} ${fresh ? s.good : ''}`} style={{ opacity: stale && (fetching || fresh) ? 1 : 0 }}>
            {fresh ? 'Up to date' : 'Updating'}
          </span>
        </div>
        <div className={s.list}>
          {/* the new row grows from 0 to its height: it slides in and pushes the rest down */}
          <div className={s.newRow} style={{ height: fresh ? 30 : 0, transition: stale ? 'height 0.35s ease-out' : 'none' }}>
            <Row {...NEW} />
          </div>
          {OLD.map((m) => (
            <Row key={m.from} {...m} />
          ))}
          <div className={`${s.cover} ${spinner ? s.on : ''}`}>
            <span className={s.spin} />
          </div>
        </div>
      </div>
      <div className={`${s.caption} ${stale ? s.good : s.bad}`}>{stale ? 'Old list now, new list next' : 'Spinner on every visit'}</div>
    </div>
  );
}

export const Before = () => <Demo stale={false} />;
export const After = () => <Demo stale />;
