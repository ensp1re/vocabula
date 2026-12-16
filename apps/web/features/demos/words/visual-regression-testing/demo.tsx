'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6400;
const CHANGE = 1000; // the CSS change lands
const TESTS = 1800;
const CHECK = 2600;
const VERDICT = 3600;

function Demo({ visual }: { visual: boolean }) {
  const { t } = useLoop(LOOP);
  const moved = t >= CHANGE;
  const checked = visual && t >= CHECK;

  let shot = 'not checked';
  let shotTone = s.muted;
  if (visual) [shot, shotTone] = checked ? ['3.2% of pixels changed', s.bad] : ['comparing', s.muted];

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={s.row}>
          <span className={s.label}>Tests</span>
          <span className={`${s.value} ${t >= TESTS ? s.good : s.muted}`}>{t >= TESTS ? '48 passed' : 'running'}</span>
        </div>
        <div className={s.row}>
          <span className={s.label}>Screenshots</span>
          <span className={`${s.value} ${shotTone}`}>{shot}</span>
        </div>
        <div className={s.preview}>
          <div className={s.page}>
            <span className={s.title}>Pro plan</span>
            <span className={s.price}>$12 a month</span>
            <span className={`${s.btn} ${moved ? s.moved : ''}`}>Buy now</span>
            {visual && (
              <>
                <span className={`${s.diff} ${checked ? s.show : ''}`} />
                <span className={`${s.diff} ${s.diffNew} ${checked ? s.show : ''}`} />
              </>
            )}
          </div>
        </div>
        <div className={`${s.verdict} ${t >= VERDICT ? s.show : ''} ${visual ? s.good : s.bad}`}>
          {visual ? 'Change caught' : 'Broken layout ships'}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo visual={false} />;
export const After = () => <Demo visual />;
