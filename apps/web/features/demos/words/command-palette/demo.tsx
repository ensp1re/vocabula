'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const START = 300;
const MENUS = [
  { name: 'File', items: ['New', 'Open', 'Save'] },
  { name: 'Edit', items: ['Undo', 'Copy', 'Paste'] },
  { name: 'View', items: ['Zoom', 'Theme', 'Sidebar'] },
  { name: 'Tools', items: ['Print', 'Export as PDF', 'Share'] },
];
const MENU_AT = [600, 1400, 2200, 3000]; // when the cursor opens each menu
const MENU_W = 44;

// Before: the user opens menu after menu. After: Cmd K, "exp", Enter.
function Demo({ palette }: { palette: boolean }) {
  const { t } = useLoop(LOOP);
  const end = palette ? 2000 : 4600;
  const total = palette ? 2 : 12; // seconds shown on the clock
  const secs = (Math.max(0, Math.min(t, end) - START) / (end - START)) * total;
  const done = t >= end;

  const open = MENU_AT.filter((at) => t >= at).length - 1; // -1: no menu opened yet
  const inTools = open === 3;
  const picked = inTools && t >= 3900;

  const typed = Math.max(0, Math.min(3, Math.floor((t - 1000) / 250) + 1));
  const keys = t >= 400 && t < 900;
  const cursorX = open < 0 ? 200 : 18 + open * MENU_W;
  const cursorY = picked ? 62 : open < 0 ? 90 : inTools && t >= 3600 ? 62 : 14;

  return (
    <div className={s.root}>
      <div className={s.win}>
        <div className={s.bar}>
          {MENUS.map((m, i) => (
            <span key={m.name} className={`${s.menu} ${!palette && open === i ? s.on : ''}`}>
              {m.name}
            </span>
          ))}
          <span className={`${s.keys} ${palette && t >= 400 && t < 2400 ? s.show : ''} ${keys ? s.down : ''}`}>
            <kbd className={s.kbd}>Cmd</kbd>
            <kbd className={s.kbd}>K</kbd>
          </span>
        </div>

        {!palette && (
          <>
            <ul className={`${s.drop} ${open >= 0 && !done ? s.show : ''}`} style={{ left: 6 + Math.max(open, 0) * MENU_W }}>
              {MENUS[Math.max(open, 0)].items.map((item) => (
                <li key={item} className={`${s.item} ${item === 'Export as PDF' && picked ? s.hot : ''}`}>
                  {item}
                </li>
              ))}
            </ul>
            <svg
              className={`${s.cursor} ${t >= 500 && t < end + 400 ? s.show : ''}`}
              style={{ transform: `translate(${cursorX}px, ${cursorY}px)` }}
              width="14"
              height="14"
              viewBox="0 0 16 16"
              aria-hidden
            >
              <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
            </svg>
          </>
        )}

        {palette && (
          <div className={`${s.pal} ${t >= 800 && t < end + 400 ? s.show : ''}`}>
            <div className={s.input}>
              <span className={s.typed}>{'exp'.slice(0, typed)}</span>
            </div>
            <div className={`${s.item} ${typed >= 3 ? s.hot : ''} ${s.res}`}>{typed >= 3 ? 'Export as PDF' : ''}</div>
          </div>
        )}
      </div>

      <div className={s.read}>
        <span className={s.goal}>Find “Export as PDF”</span>
        <span className={`${s.clock} ${done ? (palette ? s.good : s.bad) : ''}`}>{secs.toFixed(1)} s</span>
      </div>
    </div>
  );
}

export const Before = () => <Demo palette={false} />;
export const After = () => <Demo palette />;
