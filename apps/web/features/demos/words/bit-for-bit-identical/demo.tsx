'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const COLS = 8;
const ROWS = 5;
const DIFF = 3 * COLS + 5; // the one pixel that is a little off
const SHOW = 400;
const HASH = 1600;
const FLAG = 2600;
const VERDICT = 3400;

const OLD_HASH = 'a3f91c';
const NEW_HASH = 'a3f81c';

const shade = (i: number, off: number) => 15 + (((i % COLS) * 5 + Math.floor(i / COLS) * 9) % 7) * 10 + off;

function Panel({ name, isNew, check, flag, shown }: { name: string; isNew: boolean; check: boolean; flag: boolean; shown: boolean }) {
  const hash = isNew ? NEW_HASH : OLD_HASH;
  return (
    <div className={s.panel}>
      <span className={s.name}>{name}</span>
      <div className={s.image} data-on={shown}>
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span
            key={i}
            className={`${s.px} ${isNew && i === DIFF && flag ? s.flag : ''}`}
            style={{ background: `color-mix(in srgb, var(--accent) ${shade(i, isNew && i === DIFF ? 6 : 0)}%, var(--surface))` }}
          />
        ))}
      </div>
      <code className={s.hash} data-on={shown && check}>
        {hash.slice(0, 3)}
        <span className={flag && isNew ? s.bad : ''}>{hash[3]}</span>
        {hash.slice(4)}
      </code>
    </div>
  );
}

function Demo({ hashes }: { hashes: boolean }) {
  const { t } = useLoop(LOOP);
  const shown = t >= SHOW;
  const flag = hashes && t >= FLAG;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.pair}>
          <Panel name="Old exporter" isNew={false} check={hashes} flag={flag} shown={shown} />
          <svg className={s.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <Panel name="New exporter" isNew check={hashes} flag={flag} shown={shown} />
        </div>
        <div className={`${s.note} ${t >= HASH ? s.noteOn : ''}`}>{hashes ? 'SHA-256 of the file' : 'Both look fine'}</div>
        <div className={`${s.verdict} ${t >= VERDICT ? s.show : ''} ${hashes ? s.good : s.bad}`}>
          {hashes ? 'Hashes differ: caught' : 'Looks the same: ships'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo hashes={false} />;
export const After = () => <Demo hashes />;
