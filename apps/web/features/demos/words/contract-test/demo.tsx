'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7000;
const RENAME = 2400; // the API team renames name to fullName
const VERDICT = 3600;

type Chip = 'none' | 'pass' | 'fail';

function Mark({ kind }: { kind: Chip }) {
  if (kind === 'none') return <span className={s.dash} aria-hidden />;
  return (
    <svg className={kind === 'pass' ? s.good : s.bad} width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === 'pass' ? <path d="M5 12l5 5L20 7" /> : <path d="M6 6l12 12M18 6L6 18" />}
    </svg>
  );
}

function Demo({ contract }: { contract: boolean }) {
  const { t } = useLoop(LOOP);
  const renamed = t >= RENAME;
  const blocked = contract && t >= RENAME + 500;
  const broken = !contract && t >= RENAME + 800; // without a contract the rename reaches the app

  const api: Chip = t >= 600 ? 'pass' : 'none';
  const web: Chip = t >= 1000 ? 'pass' : 'none';
  const con: Chip = !contract ? 'none' : blocked ? 'fail' : t >= 1400 ? 'pass' : 'none';

  const chips: [string, Chip][] = [
    ['API tests', api],
    ['Web tests', web],
    ['Contract', con],
  ];

  return (
    <div className={s.root}>
      <div className={s.row}>
        <div className={`${s.card} ${blocked ? s.blockedCard : ''}`}>
          <span className={s.label}>API</span>
          <div className={s.field}>
            <code className={`${s.code} ${renamed ? s.hide : ''}`}>name: &quot;Ada&quot;</code>
            <code className={`${s.code} ${s.over} ${renamed ? '' : s.hide} ${blocked ? s.bad : ''}`}>fullName: &quot;Ada&quot;</code>
          </div>
        </div>
        <svg className={s.arrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
        <div className={`${s.card} ${broken ? s.brokenCard : ''}`}>
          <span className={s.label}>Web app</span>
          <div className={s.field}>
            <code className={s.code}>user.name</code>
          </div>
          <span className={`${s.out} ${broken ? s.bad : s.good}`}>Hello, {broken ? 'undefined' : 'Ada'}</span>
        </div>
      </div>

      <ul className={s.chips}>
        {chips.map(([name, kind]) => (
          <li key={name} className={`${s.chip} ${kind === 'none' ? s.muted : ''}`} data-kind={kind}>
            <Mark kind={kind} />
            <span>{name}</span>
          </li>
        ))}
      </ul>

      <span className={`${s.verdict} ${contract ? s.good : s.bad}`} data-on={t >= VERDICT}>
        {contract ? 'Blocked before it ships' : 'Live app shows undefined'}
      </span>
    </div>
  );
}

export const Before = () => <Demo contract={false} />;
export const After = () => <Demo contract />;
