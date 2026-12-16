'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7200;
const CHANGE = 1000; // the change shows
const BUMP = 1800; // the new version number shows
const REACT = 3000; // apps meet the new version
const STEP = 400; // Before: apps update one by one

const APPS = ['App A', 'App B', 'App C'];

const Check = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12l5 5L20 7" />
  </svg>
);
const Cross = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

function Demo({ semver }: { semver: boolean }) {
  const { t } = useLoop(LOOP);
  const next = semver ? '3.0.0' : '2.4.0';
  const apps = APPS.map((_, i) => t >= REACT + i * STEP);
  const broken = semver ? 0 : apps.filter(Boolean).length;

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.head}>
          <code className={s.name}>date-kit</code>
          <span className={s.version}>
            <span className={`${s.kind} ${semver ? s.major : ''}`} data-show={t >= BUMP}>{semver ? 'major' : 'minor'}</span>
            <code className={s.num}>{t >= BUMP ? next : '2.3.1'}</code>
          </span>
        </div>
        <div className={s.change} data-show={t >= CHANGE}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden>
            <path d="M5 12h14" />
          </svg>
          <code>Removes parseDate()</code>
        </div>
      </div>

      <div className={s.apps}>
        {APPS.map((name, i) => {
          const met = apps[i];
          const state = !met ? 'idle' : semver ? 'safe' : 'broken';
          return (
            <div key={name} className={s.app} data-state={state}>
              <span className={s.appName}>{name}</span>
              <code className={s.small}>Allows 2.x</code>
              <code className={s.small}>Uses {met && !semver ? next : '2.3.1'}</code>
              <span className={s.status}>
                {state === 'broken' ? <Cross /> : <Check />}
                {state === 'broken' ? 'Broken' : state === 'safe' ? 'Safe' : 'Works'}
              </span>
            </div>
          );
        })}
      </div>

      <div className={`${s.label} ${semver ? s.good : s.bad}`}>
        {semver ? (t >= REACT + 300 ? 'No app broke' : '') : broken > 0 ? `${broken} of 3 apps broke` : ''}
      </div>
    </div>
  );
}

export const Before = () => <Demo semver={false} />;
export const After = () => <Demo semver />;
