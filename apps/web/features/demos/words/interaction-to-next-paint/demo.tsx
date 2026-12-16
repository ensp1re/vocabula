'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const OUT = 5400;
const CLICK = 1200;
const ALL = [
  ['Desk lamp', '$24', true],
  ['Notebook set', '$12', false],
  ['Water bottle', '$18', true],
  ['Backpack', '$59', false],
  ['Headphones', '$79', true],
] as const;
const IN_STOCK = [
  ['Desk lamp', '$24', true],
  ['Water bottle', '$18', true],
  ['Headphones', '$79', true],
  ['Phone stand', '$15', true],
  ['Keyboard', '$45', true],
] as const;

function Demo({ fast }: { fast: boolean }) {
  const { t, n } = useLoop(LOOP);
  const tick = fast ? CLICK + 50 : CLICK + 650; // the box ticks at once, or after the freeze
  const update = fast ? tick + 400 : tick;
  const checked = t >= tick;
  const busy = fast && t >= tick && t < update;
  const rows = t >= update ? IN_STOCK : ALL;

  return (
    <div className={s.root}>
      <div key={n} className={s.run} data-out={t >= OUT}>
        <div className={s.card}>
          <div className={s.head}>
            <div className={s.check}>
              <span className={s.box} data-on={checked} data-press={t >= CLICK && t < CLICK + 150}>
                <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <svg className={s.cursor} data-in={t >= 300 && t < OUT} data-press={t >= CLICK && t < CLICK + 150} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
              </svg>
              <span className={s.label}>In stock only</span>
            </div>
            <span className={s.count}>{t >= update ? '3,184' : '5,000'} products</span>
          </div>
          <div className={s.listWrap}>
            <div className={s.list} data-busy={busy}>
              {rows.map(([name, price, stock], i) => (
                <div key={i} className={s.row}>
                  <span className={stock ? '' : s.out}>{name}</span>
                  <span className={s.price}>{stock ? price : 'Sold out'}</span>
                </div>
              ))}
            </div>
            <span className={s.hint} data-on={busy}>Updating</span>
          </div>
        </div>
        <div className={s.readout} data-fast={fast} data-on={checked}>
          INP {fast ? 40 : 650} ms
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo fast={false} />;
export const After = () => <Demo fast />;
