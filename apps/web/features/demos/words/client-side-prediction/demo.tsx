'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const DOWN = 1000; // the player holds right from here
const UP = 3000;
const LAG = 600; // 150 ms ping, in slow motion
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const pos = (t: number) => 85 * clamp((t - DOWN) / (UP - DOWN));

function Demo({ predict }: { predict: boolean }) {
  const { t, n } = useLoop(LOOP);
  const server = pos(t - LAG);
  const you = predict ? pos(t) : server;
  const confirmed = predict && t >= UP + LAG;

  return (
    <div className={s.root}>
      <div className={s.read}>
        <span className={`${s.key} ${t >= DOWN && t < UP ? s.pressed : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>150 ms ping, slow motion</span>
      </div>
      <div className={`${s.card} ${s.field}`}>
        <div className={s.track}>
          <span key={`s${n}`} className={s.ghost} style={{ left: `${server}%`, transform: `translateX(-${server}%)` }} />
          <span key={`y${n}`} className={s.box} style={{ left: `${you}%`, transform: `translateX(-${you}%)` }} />
          <span className={s.ground} />
        </div>
        <div className={s.legend}>
          <span><i className={s.swatch} />Your screen</span>
          <span><i className={`${s.swatch} ${s.dashed}`} />Server</span>
        </div>
      </div>
      <div className={s.read}>
        <span>{predict ? 'Moves, then server confirms' : 'Waits for the server'}</span>
        <span className={`${s.tag} ${predict ? s.good : s.bad} ${t >= DOWN ? '' : s.hide}`}>
          {predict ? (
            <>
              {confirmed ? 'Confirmed' : '0 ms late'}
              <svg className={`${s.check} ${confirmed ? '' : s.hide}`} width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                <path d="M2 6.5l3 3 5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          ) : (
            '150 ms late'
          )}
        </span>
      </div>
    </div>
  );
}

export const Before = () => <Demo predict={false} />;
export const After = () => <Demo predict />;
