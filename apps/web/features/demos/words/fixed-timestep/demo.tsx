'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const START = 600;
const SLOW = 2.5; // the jump is played in slow motion so the heights are easy to see
const G = 3000;
const V0 = 600;
const BOX = 14;
const GROUND = 2;

/** Plain Euler physics. `stepHz` is how often physics runs, `fps` is how often the screen draws. */
function jump(stepHz: number, fps: number, elapsed: number) {
  const dt = 1 / stepHz;
  const frameTime = Math.floor(elapsed * fps) / fps;
  const steps = Math.floor(frameTime * stepHz + 1e-9);
  let y = 0;
  let v = V0;
  let peak = 0;
  for (let i = 0; i < steps; i++) {
    y += v * dt;
    v -= G * dt;
    if (y <= 0) return { y: 0, peak };
    peak = Math.max(peak, y);
  }
  return { y, peak };
}

const REF = jump(60, 60, 2).peak;

function Machine({ fps, fixed, elapsed }: { fps: number; fixed: boolean; elapsed: number }) {
  const { y, peak } = jump(fixed ? 60 : fps, fps, Math.max(0, elapsed));
  return (
    <div className={s.machine}>
      <div className={s.head}>
        {fps} fps
        <span className={s.peak}>Peak {Math.round(peak)}</span>
      </div>
      <div className={s.panel}>
        <span className={s.guide} style={{ bottom: GROUND + REF + BOX }} />
        <span className={s.box} style={{ bottom: GROUND, transform: `translateY(${-y}px)` }} />
        <span className={s.ground} />
      </div>
    </div>
  );
}

function Demo({ fixed }: { fixed: boolean }) {
  const { t } = useLoop(LOOP);
  const elapsed = (t - START) / 1000 / SLOW;
  const shown = elapsed > 0.2;

  return (
    <div className={s.root}>
      <div className={s.machines}>
        <Machine fps={30} fixed={fixed} elapsed={elapsed} />
        <Machine fps={144} fixed={fixed} elapsed={elapsed} />
      </div>
      <div className={s.read}>
        Same jump, two machines
        <span className={`${s.tag} ${fixed ? s.good : s.bad} ${shown ? '' : s.hide}`}>{fixed ? 'Same height' : 'Heights differ'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo fixed={false} />;
export const After = () => <Demo fixed />;
