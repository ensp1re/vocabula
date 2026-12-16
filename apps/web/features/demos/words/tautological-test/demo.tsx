'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 6000;
const SHOP_AT = 400;
const LINE_AT = [1200, 1900];
const RUN_AT = 2800;
const RESULT_AT = 3400;

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden>
      <path d={ok ? 'M20 6 9 17l-5-5' : 'M18 6 6 18M6 6l12 12'} />
    </svg>
  );
}

function Demo({ fixed }: { fixed: boolean }) {
  const { t } = useLoop(LOOP);
  const done = t >= RESULT_AT;

  return (
    <div className={s.root}>
      <div className={s.shop} data-on={t >= SHOP_AT}>
        <div>
          <div className={s.item}>Price $50, 20% off</div>
          <div className={s.note}>Should be $40</div>
        </div>
        <div className={s.price}>$10</div>
      </div>
      <div className={s.panel}>
        <div className={s.file}>discount.test.ts</div>
        <div className={s.code}>
          {fixed ? (
            <div className={s.line} data-on={t >= LINE_AT[0]}>
              expect(<mark>discount(50, 20)</mark>).toBe(<mark>40</mark>)
            </div>
          ) : (
            <>
              <div className={s.line} data-on={t >= LINE_AT[0]}>
                const want = <mark>discount(50, 20)</mark>
              </div>
              <div className={s.line} data-on={t >= LINE_AT[1]}>
                expect(<mark>discount(50, 20)</mark>).toBe(want)
              </div>
            </>
          )}
        </div>
        <div className={`${s.result} ${done ? (fixed ? s.failed : s.passed) : ''}`}>
          {done ? (
            <>
              <Mark ok={!fixed} />
              {fixed ? 'Got 10, want 40' : '1 passed'}
            </>
          ) : t >= RUN_AT ? (
            'Running'
          ) : (
            ''
          )}
        </div>
      </div>
    </div>
  );
}

export const Before = () => <Demo fixed={false} />;
export const After = () => <Demo fixed />;
