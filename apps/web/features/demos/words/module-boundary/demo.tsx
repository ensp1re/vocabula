'use client';

import { useId } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const RESET = 5600;
const GOOD = 600; // the allowed arrows
const WRONG = 1600; // the wrong imports
const FLAG = 2400; // After: the check flags the wrong import
const RESULT = 3200;

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);
const Cross = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const BOXES = [
  { name: 'UI', x: 6 },
  { name: 'API', x: 91 },
  { name: 'DB', x: 176 },
];

function Demo({ bounded }: { bounded: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < RESET;
  const on = (ms: number) => (live && t >= ms ? s.in : '');
  const id = useId().replace(/:/g, '');

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.rule}>{bounded ? 'Rule: UI uses API, API uses DB' : 'No rule'}</div>
        <svg className={s.diagram} width="100%" height="96" viewBox="0 0 234 96" aria-hidden>
          <defs>
            <marker id={`${id}-ok`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0L8 4L0 8z" className={s.headOk} />
            </marker>
            <marker id={`${id}-bad`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0L8 4L0 8z" className={s.headBad} />
            </marker>
          </defs>

          <g className={`${s.fade} ${on(GOOD)}`}>
            <path d="M58 49H90" className={s.ok} markerEnd={`url(#${id}-ok)`} />
            <path d="M143 49H175" className={s.ok} markerEnd={`url(#${id}-ok)`} />
          </g>

          <g className={`${s.fade} ${on(WRONG)}`}>
            <path d="M32 38C32 -4 202 -4 202 37" className={bounded ? s.blocked : s.bad} markerEnd={`url(#${id}-bad)`} />
            {!bounded && (
              <>
                <path d="M202 60C202 94 117 94 117 61" className={s.bad} markerEnd={`url(#${id}-bad)`} />
                <path d="M190 60C190 100 32 100 32 61" className={s.bad} markerEnd={`url(#${id}-bad)`} />
              </>
            )}
          </g>

          {BOXES.map((b) => (
            <g key={b.name}>
              <rect x={b.x} y="38" width="52" height="22" rx="6" className={s.box} />
              <text x={b.x + 26} y="53" textAnchor="middle" className={s.label}>{b.name}</text>
            </g>
          ))}

          {bounded && (
            <g className={`${s.fade} ${on(FLAG)}`}>
              <rect x="87" y="2" width="60" height="16" rx="8" className={s.flag} />
              <text x="117" y="13" textAnchor="middle" className={s.flagText}>Blocked</text>
            </g>
          )}
        </svg>
      </div>

      <div className={`${s.out} ${on(RESULT)} ${bounded ? s.good : s.bad}`}>
        {bounded ? <Check /> : <Cross />}
        {bounded ? 'The check flags the wrong import' : 'UI imports the database'}
      </div>
    </div>
  );
}

export const Before = () => <Demo bounded={false} />;
export const After = () => <Demo bounded />;
