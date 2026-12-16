'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const OUT = 5900;
const NOTES = [
  ['Meeting notes', 'Agenda for Monday'],
  ['Shopping list', 'Milk, rice, coffee'],
  ['Book ideas', 'Three short stories'],
  ['Trip plan', 'Train at 8:40'],
];
const FOLDERS = ['All notes', 'Work', 'Ideas', 'Trash'];

function Demo({ staged }: { staged: boolean }) {
  const { t, n } = useLoop(LOOP);
  const frameAt = staged ? 300 : 2400;
  const rowsAt = staged ? 1200 : 2400;
  const frame = t >= frameAt;
  const rows = t >= rowsAt;

  return (
    <div className={s.root}>
      <div key={n} className={s.run} data-out={t >= OUT}>
        <div className={s.win}>
          <span className={s.spin} data-on={!frame} />
          <div className={s.ui} data-on={frame}>
            <div className={s.bar}>
              <span className={s.dots}>
                <i /><i /><i />
              </span>
              <span className={s.winTitle}>Notes</span>
            </div>
            <div className={s.body}>
              <div className={s.side}>
                {FOLDERS.map((f, i) => (
                  <span key={f} className={`${s.folder} ${i === 0 ? s.on : ''}`}>{f}</span>
                ))}
              </div>
              <div className={s.main}>
                <div className={s.top}>
                  <span className={s.topTitle}>All notes</span>
                  <span className={s.add}>New</span>
                </div>
                <div className={s.list}>
                  {NOTES.map(([title, preview], i) => (
                    <div key={title} className={s.row}>
                      <div className={s.skel} data-on={!rows}>
                        <i style={{ width: '55%' }} />
                        <i style={{ width: '80%' }} />
                      </div>
                      <div className={`${s.note} ${i === 0 ? s.first : ''}`} data-on={rows}>
                        <span className={s.noteTitle}>{title}</span>
                        <span className={s.notePrev}>{preview}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={s.readout} data-good={staged} data-on={frame}>
          Usable in {(frameAt / 1000).toFixed(1)} s
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo staged={false} />;
export const After = () => <Demo staged />;
