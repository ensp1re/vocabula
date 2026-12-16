'use client';

import type { CSSProperties } from 'react';
import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5200;
const SHOW = 400;
const MOVE = 1000;
const ARRIVE = 2400;
const HIDE = 4400;

const ROW = 28;
const SUB_ROW = 26;
const MENU_W = 92;
const MENUS = [
  { label: 'Share', sub: ['Email', 'Link', 'Embed'] },
  { label: 'Export', sub: ['PDF', 'PNG'] },
  { label: 'Delete', sub: [] },
];
// The cursor goes in a straight line from Share to the last item of its submenu.
const FROM = { x: 34, y: ROW / 2 };
const TO = { x: MENU_W + 40, y: SUB_ROW * 2.5 };
const yAtEdge = FROM.y + ((MENU_W - FROM.x) / (TO.x - FROM.x)) * (TO.y - FROM.y);

function Demo({ intent }: { intent: boolean }) {
  const { t } = useLoop(LOOP);
  const k = Math.min(1, Math.max(0, (t - MOVE) / (ARRIVE - MOVE)));
  const x = FROM.x + k * (TO.x - FROM.x);
  const y = FROM.y + k * (TO.y - FROM.y);
  const visible = t >= SHOW && t < HIDE;

  // Without intent, the item under the cursor wins. With intent, the first menu stays open.
  const active = !visible ? -1 : intent ? 0 : Math.floor((x < MENU_W ? y : yAtEdge) / ROW);
  const subRow = active >= 0 && x >= MENU_W ? Math.floor((y - active * ROW) / SUB_ROW) : -1;

  return (
    <div className={s.root}>
      <div className={s.menu}>
        <div className={s.list}>
          {MENUS.map((m, i) => (
            <div key={m.label} className={`${s.item} ${active === i ? s.hot : ''}`}>
              <span>{m.label}</span>
              {m.sub.length > 0 && (
                <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden>
                  <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>
        {MENUS.map((m, i) => (
          <div key={m.label} className={`${s.sub} ${active === i ? s.shown : ''}`} style={{ '--i': i } as CSSProperties}>
            {m.sub.map((name, j) => (
              <div key={name} className={`${s.subItem} ${active === i && subRow === j ? s.hot : ''}`}>
                {name}
              </div>
            ))}
          </div>
        ))}
        <svg
          className={s.cursor}
          style={{ transform: `translate(${x}px, ${y}px)` }}
          data-show={visible}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden
        >
          <path d="M2 1l11 6-5 1.5L6 14z" fill="var(--ink)" stroke="var(--surface)" strokeWidth="1" />
        </svg>
      </div>
      <div className={`${s.cap} ${intent ? s.good : s.bad}`}>{intent ? 'Submenu stays open' : 'Switches to the wrong submenu'}</div>
    </div>
  );
}

export const Before = () => <Demo intent={false} />;
export const After = () => <Demo intent />;
