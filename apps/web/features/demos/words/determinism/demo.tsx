'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const STEP = 600;
const SEQ_A = [5, 2, 9, 6, 11, 1, 4, 8]; // cell the enemy moves to, one value per tick
const SEQ_B = [5, 2, 7, 0, 3, 10, 6, 1]; // unseeded: the first roll matches by chance, then it drifts

function Machine({ name, note, cell, off }: { name: string; note: string; cell: number; off: boolean }) {
  return (
    <div className={s.machine}>
      <div className={s.head}>
        {name}
        <span className={s.note}>{note}</span>
      </div>
      <div className={s.grid}>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={s.cell} />
        ))}
        <span className={`${s.enemy} ${off ? s.off : ''}`} style={{ transform: `translate(${(cell % 4) * 100}%, ${Math.floor(cell / 4) * 100}%)` }}>
          <span className={s.dot} />
        </span>
      </div>
    </div>
  );
}

function Demo({ seeded }: { seeded: boolean }) {
  const { t } = useLoop(LOOP);
  const step = Math.min(SEQ_A.length - 1, Math.floor(t / STEP));
  const a = SEQ_A[step];
  const b = (seeded ? SEQ_A : SEQ_B)[step];
  const same = a === b;

  return (
    <div className={s.root}>
      <div className={s.machines}>
        <Machine name="Machine A" note={seeded ? 'seed 42' : 'no seed'} cell={a} off={false} />
        <Machine name="Machine B" note={seeded ? 'seed 42' : 'no seed'} cell={b} off={!same} />
      </div>
      <div className={s.read}>
        Same inputs on both
        <span className={`${s.tag} ${same ? s.good : s.bad}`}>{same ? 'In sync' : 'Desync'}</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo seeded={false} />;
export const After = () => <Demo seeded />;
