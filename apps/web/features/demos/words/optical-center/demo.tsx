'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const H = 148; // inside height of the slide
const CONTENT = 44; // title + subtitle
const MIDDLE = (H - CONTENT) / 2;
const RAISE = 8; // about 5% of the slide height

function Gap({ top, px, show, i }: { top: number; px: number; show: boolean; i: number }) {
  const delay = { transitionDelay: `${i * 200}ms` };
  return (
    <>
      <span className={s.mark} data-show={show} style={{ top, height: px, ...delay }} />
      <span className={s.num} data-show={show} style={{ top: top + px / 2, ...delay }}>
        {px}
      </span>
    </>
  );
}

function Demo({ optical }: { optical: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5400;
  const top = optical ? MIDDLE - RAISE : MIDDLE;

  return (
    <div className={s.root}>
      <div className={s.slide} data-ok={optical}>
        <div className={s.content} style={{ top }}>
          <div className={s.title}>Year in review</div>
          <div className={s.sub}>March 2026</div>
        </div>
        <Gap top={0} px={top} show={show} i={0} />
        <Gap top={top + CONTENT} px={H - CONTENT - top} show={show} i={1} />
      </div>
      <div className={`${s.readout} ${optical ? s.good : s.bad}`}>
        {optical ? 'Moved up 5%, looks centered' : 'Exact middle, looks too low'}
      </div>
    </div>
  );
}

export const Before = () => <Demo optical={false} />;
export const After = () => <Demo optical />;
