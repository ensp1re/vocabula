'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
// Gaps in order: title-subtitle, subtitle-fields, between fields, fields-button.
const RANDOM = [5, 22, 13, 7];
const SCALE = [4, 24, 8, 16];

function Gap({ px, show, i }: { px: number; show: boolean; i: number }) {
  return (
    <div className={s.gap} style={{ height: px }}>
      <span className={s.mark} data-show={show} style={{ transitionDelay: `${i * 150}ms` }} />
      <span className={s.num} data-show={show} style={{ transitionDelay: `${i * 150}ms` }}>
        {px}
      </span>
    </div>
  );
}

function Demo({ scale }: { scale: boolean }) {
  const { t } = useLoop(LOOP);
  const gaps = scale ? SCALE : RANDOM;
  const show = t >= 800 && t < 5400;

  return (
    <div className={s.root}>
      <div className={s.card} data-ok={scale}>
        <div className={s.title}>Sign up</div>
        <Gap px={gaps[0]} show={show} i={0} />
        <div className={s.sub}>Free for 14 days</div>
        <Gap px={gaps[1]} show={show} i={1} />
        <div className={s.field}>Email</div>
        <Gap px={gaps[2]} show={show} i={2} />
        <div className={s.field}>Password</div>
        <Gap px={gaps[3]} show={show} i={3} />
        <div className={s.btn}>Create account</div>
      </div>
      <div className={`${s.readout} ${scale ? s.good : s.bad}`}>
        {scale ? 'Gaps from one scale: 4, 8, 16, 24' : 'Random gaps: 5, 22, 13, 7'}
      </div>
    </div>
  );
}

export const Before = () => <Demo scale={false} />;
export const After = () => <Demo scale />;
