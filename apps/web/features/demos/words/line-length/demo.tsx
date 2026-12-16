'use client';

import { useEffect, useRef, useState } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const LINE_H = 15; // must match line-height in demo.module.css
const STEP = 450;
const TEXT =
  'Good reading starts with the shape of the text. When each line is short, the eye finds the start of the next line with ease. When each line is long, the eye gets lost on the way back. Short lines also give the text a calm shape.';

function Demo({ short }: { short: boolean }) {
  const { t } = useLoop(LOOP);
  const ref = useRef<HTMLParagraphElement>(null);
  const [lines, setLines] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setLines(Math.max(1, Math.round(el.offsetHeight / LINE_H))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A band reads the text line by line, like an eye does.
  const reading = t >= 600 && t < 5600;
  const row = Math.min(lines - 1, Math.max(0, Math.floor((t - 600) / STEP)));

  return (
    <div className={s.root}>
      <div className={`${s.col} ${short ? s.short : ''}`}>
        <div className={s.ruler} />
        <div className={s.wrap}>
          <div className={s.band} style={{ transform: `translateY(${row * LINE_H}px)`, opacity: reading ? 1 : 0 }} />
          <p ref={ref} className={s.text}>
            {TEXT}
          </p>
        </div>
      </div>
      <div className={`${s.readout} ${short ? s.good : s.bad}`}>{short ? 'Easy to follow' : 'Hard to follow'}</div>
    </div>
  );
}

export const Before = () => <Demo short={false} />;
export const After = () => <Demo short />;
