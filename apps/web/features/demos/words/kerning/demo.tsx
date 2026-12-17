'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
// Space before each letter, in em. W-A and A-T are the pairs this serif kerns most. T-E and E-R need nothing.
const LETTERS = [
  { ch: 'W', kern: 0 },
  { ch: 'A', kern: -0.08 },
  { ch: 'T', kern: -0.11 },
  { ch: 'E', kern: 0 },
  { ch: 'R', kern: 0 },
];

function Demo({ kerned }: { kerned: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= 800 && t < 5200;

  return (
    <div className={`${s.root} ${kerned ? s.kerned : ''}`}>
      <div className={s.card}>
        {/* Letters are inline-blocks, so the font's own kerning does not apply: only the margins below do. */}
        <div className={s.word} aria-label="Water">
          {LETTERS.map((l, i) => (
            <span key={i} className={s.letter} style={{ marginLeft: kerned ? `${l.kern}em` : 0 }}>
              {l.kern !== 0 && <span className={s.mark} data-show={show} style={{ transitionDelay: `${i * 150}ms` }} />}
              {l.ch}
            </span>
          ))}
        </div>
      </div>
      <div className={`${s.readout} ${kerned ? s.good : s.bad}`}>
        {kerned ? 'Every pair looks evenly spaced' : 'Big gaps after W and A'}
      </div>
    </div>
  );
}

export const Before = () => <Demo kerned={false} />;
export const After = () => <Demo kerned />;
