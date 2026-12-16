'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 7200;
const START = 400;
const OPEN = 4600; // someone opens the editor
const OUT = 6800;
const BEFORE_LOAD = 3000; // 2.4 MB in one file
const AFTER_LOAD = 500; // 300 KB
const EDITOR_LOAD = 1000; // After: the editor file loads when asked

function Demo({ split }: { split: boolean }) {
  const { t } = useLoop(LOOP);
  const live = t < OUT;
  const first = split ? AFTER_LOAD : BEFORE_LOAD;
  const appAt = START + first;
  const editorAt = split ? OPEN + 200 + EDITOR_LOAD : OPEN + 200;
  const appUp = live && t >= appAt;
  const open = live && t >= OPEN;
  const editorUp = open && t >= editorAt;
  const pct = (from: number, len: number) => (live ? Math.min(1, Math.max(0, (t - from) / len)) : 0);

  const files = split
    ? [
        { name: 'app.js', size: '300 KB', p: pct(START, AFTER_LOAD) },
        { name: 'editor.js', size: '2.1 MB', p: pct(OPEN + 200, EDITOR_LOAD) },
      ]
    : [
        { name: 'main.js', size: '2.4 MB', p: pct(START, BEFORE_LOAD) },
        { name: 'editor.js', size: 'in main.js', p: 0 },
      ];

  return (
    <div className={s.root}>
      <div className={s.files}>
        {files.map((f) => (
          <div key={f.name} className={s.file}>
            <code className={s.name}>{f.name}</code>
            <span className={s.size}>{f.size}</span>
            <span className={s.meter}>
              <i className={s.fill} style={{ width: `${f.p * 100}%` }} />
            </span>
          </div>
        ))}
      </div>
      <div className={s.win}>
        <div className={s.tabs}>
          <span className={`${s.tab} ${!open ? s.on : ''}`}>Home</span>
          <span className={`${s.tab} ${open ? s.on : ''}`}>Editor</span>
          <span className={`${s.time} ${split ? s.good : s.bad}`} data-on={appUp}>
            First screen {split ? '0.5' : '3.0'} s
          </span>
        </div>
        <div className={s.page}>
          {!appUp || (open && !editorUp) ? (
            <div className={s.skel}>
              <i style={{ width: '60%' }} />
              <i style={{ width: '90%' }} />
              <i style={{ width: '45%' }} />
            </div>
          ) : open ? (
            <div className={s.code}>
              <i style={{ width: '40%' }} />
              <i style={{ width: '70%', marginLeft: 10 }} />
              <i style={{ width: '55%', marginLeft: 10 }} />
              <i style={{ width: '25%' }} />
            </div>
          ) : (
            <div className={s.home}>
              <i style={{ width: '50%' }} />
              <i style={{ width: '85%' }} />
              <i style={{ width: '70%' }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo split={false} />;
export const After = () => <Demo split />;
