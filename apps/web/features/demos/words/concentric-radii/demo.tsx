'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5000;
const SHOW = 800;
const END = 4400;
const OUTER = 24;
const PAD = 12;

function Demo({ concentric }: { concentric: boolean }) {
  const { t } = useLoop(LOOP);
  const shown = t >= SHOW && t < END;
  const inner = concentric ? OUTER - PAD : OUTER;

  return (
    <div className={s.root}>
      <div className={`${s.card} ${shown ? s.gap : ''}`} style={{ borderRadius: OUTER, padding: PAD }}>
        <div className={s.photo} style={{ borderRadius: inner }}>
          <span className={s.sun} />
          <span className={s.hill} />
        </div>
      </div>
      <div className={`${s.readout} ${shown ? s.show : ''}`}>
        <div className={s.row}>
          <span>Outer {OUTER} px</span>
          <span>Padding {PAD} px</span>
        </div>
        <div className={`${s.row} ${concentric ? s.good : s.bad}`}>
          <span>Inner {concentric ? `${OUTER} − ${PAD} = ${inner}` : inner} px</span>
          <span>{concentric ? 'Even gap' : 'Gap grows at corners'}</span>
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo concentric={false} />;
export const After = () => <Demo concentric />;
