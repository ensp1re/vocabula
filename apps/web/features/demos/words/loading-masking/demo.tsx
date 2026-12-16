'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const WALK_END = 1000; // the player reaches the exit of area 1
const LOAD_END = 4000; // area 2 needs 3 s to load on both sides

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const lerp = (a: number, b: number, p: number) => a + (b - a) * clamp(p);

function Demo({ masked }: { masked: boolean }) {
  const { t } = useLoop(LOOP);
  const loading = t >= WALK_END && t < LOAD_END;
  const progress = (t - WALK_END) / (LOAD_END - WALK_END);
  const arrived = t >= LOAD_END;

  // player position in % of the stage width
  let x = lerp(6, 30, t / WALK_END);
  if (masked) {
    if (loading || arrived) x = lerp(30, 66, progress);
    if (arrived) x = lerp(66, 90, (t - LOAD_END) / 1000);
  } else if (arrived) {
    x = lerp(68, 90, (t - LOAD_END) / 1000);
  }

  return (
    <div className={s.root}>
      <div className={s.stage}>
        <div className={s.room} style={{ left: 0, width: '34%' }}>
          <span className={s.name}>Area 1</span>
        </div>
        <div className={s.corridor} />
        <div className={s.room} style={{ left: '66%', width: '34%', opacity: 0.25 + 0.75 * clamp(progress) }}>
          <span className={s.name}>Area 2</span>
        </div>
        <div className={s.player} style={{ left: `${x}%` }} />
        <div className={`${s.screen} ${!masked && loading ? s.on : ''}`}>
          <span className={s.loadText}>Loading</span>
          <div className={s.track}>
            <div className={s.fill} style={{ width: `${clamp(progress) * 100}%` }} />
          </div>
        </div>
      </div>
      <div className={`${s.caption} ${arrived ? (masked ? s.good : s.bad) : ''}`}>
        {!arrived ? '' : masked ? 'No loading screen' : '3 s loading screen'}
      </div>
    </div>
  );
}

export const Before = () => <Demo masked={false} />;
export const After = () => <Demo masked />;
