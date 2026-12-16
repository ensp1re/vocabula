'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const IMAGE = 1700; // the image arrives late on both sides
const TAP = 2300;
const RESET = 5200;

function Demo({ reserved }: { reserved: boolean }) {
  const { t } = useLoop(LOOP);
  const loaded = t >= IMAGE && t < RESET;
  const tapped = t >= TAP && t < RESET;
  // The tap lands on Follow only if the image pushed the page down.
  const wrong = !reserved && loaded;
  const hit = tapped && t < TAP + 150;

  return (
    <div className={s.root}>
      <div className={s.card}>
        {/* reserved: the box exists from the start. Not reserved: it appears with the image. */}
        {(reserved || loaded) && (
          <div className={`${s.image} ${loaded ? s.ready : ''}`}>
            {loaded && (
              <svg width="100%" height="100%" viewBox="0 0 100 36" preserveAspectRatio="xMidYMid slice" aria-hidden>
                <circle cx="78" cy="11" r="5" fill="var(--mark)" />
                <path d="M0 36L28 14l18 14 14-9 40 17z" fill="var(--accent)" opacity="0.7" />
              </svg>
            )}
          </div>
        )}
        <div className={s.title}>New bridge opens Friday</div>
        <button type="button" tabIndex={-1} className={`${s.follow} ${tapped && wrong ? s.on : ''} ${hit && wrong ? s.press : ''}`}>
          {tapped && wrong ? 'Following' : 'Follow'}
        </button>
        <div className={s.text}>The city says traffic will be calm.</div>
        <button type="button" tabIndex={-1} className={`${s.more} ${tapped && !wrong ? s.on : ''} ${hit && !wrong ? s.press : ''}`}>
          Read more
        </button>
        <svg className={s.cursor} data-in={t >= 500 && t < RESET} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.caption} ${tapped ? (wrong ? s.bad : s.good) : ''}`}>
        {!tapped ? '' : wrong ? 'Tapped Follow by mistake' : 'Tapped Read more'}
      </div>
    </div>
  );
}

export const Before = () => <Demo reserved={false} />;
export const After = () => <Demo reserved />;
