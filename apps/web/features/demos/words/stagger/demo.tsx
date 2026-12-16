'use client';

import type { CSSProperties } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 4800;
const SHOW = 600;
const RESET = 3800;
const NAMES = ['Maya Chen', 'Leo Park', 'Ana Silva', 'Sam Okoye', 'Ida Berg'];

function Demo({ stagger }: { stagger: boolean }) {
  const { t } = useLoop(LOOP);
  const show = t >= SHOW && t < RESET;

  return (
    <div className={`${s.root} ${stagger ? s.stagger : ''}`}>
      <div className={`${s.list} ${show ? s.show : ''}`}>
        {NAMES.map((name, i) => (
          <div key={name} className={s.row} style={{ '--i': i } as CSSProperties}>
            <span className={s.avatar}>{name[0]}</span>
            <span className={s.name}>{name}</span>
            <i />
          </div>
        ))}
      </div>
      <div className={`${s.cap} ${stagger ? s.good : s.bad}`}>{stagger ? 'One by one, 50 ms apart' : 'All at once'}</div>
    </div>
  );
}

export const Before = () => <Demo stagger={false} />;
export const After = () => <Demo stagger />;
