'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const CLOSE = [19, 17, 16, 15]; // heading, subheading, body, caption
const SCALE = [24, 19, 15, 12]; // ratio about 1.25
const LEVELS = [
  { id: 'h', text: 'Spring sale' },
  { id: 'sub', text: 'Up to 40% off' },
  { id: 'body', text: 'Shoes, bags, and coats.' },
  { id: 'cap', text: 'Ends on Sunday' },
];

function Demo({ scale }: { scale: boolean }) {
  const { t } = useLoop(LOOP);
  const sizes = scale ? SCALE : CLOSE;
  const show = t >= 800 && t < 5400;

  return (
    <div className={s.root}>
      <div className={s.page}>
        {LEVELS.map((l, i) => (
          <div key={l.id} className={`${s.row} ${s[l.id]}`}>
            <span style={{ fontSize: sizes[i] }}>{l.text}</span>
            <span className={s.size} data-show={show} style={{ transitionDelay: `${i * 150}ms` }}>
              {sizes[i]}
            </span>
          </div>
        ))}
      </div>
      <div className={`${s.readout} ${scale ? s.good : s.bad}`}>{scale ? 'Four clear levels' : 'The levels blur together'}</div>
    </div>
  );
}

export const Before = () => <Demo scale={false} />;
export const After = () => <Demo scale />;
