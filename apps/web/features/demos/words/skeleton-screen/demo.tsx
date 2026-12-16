'use client';

import { useLoop } from '../../hooks/use-loop';
import s from './demo.module.css';

const LOOP = 5600;
const LOADED = 2200;
const RESET = 5200;

// With a skeleton, each real element also renders while loading, but its text is hidden
// and it gets a gray fill. So the placeholder has the exact size of the final content.
function Demo({ skeleton }: { skeleton: boolean }) {
  const { t } = useLoop(LOOP);
  const loaded = t >= LOADED && t < RESET;
  const gray = skeleton && !loaded ? s.gray : '';
  const hide = !skeleton && !loaded ? s.hide : '';

  return (
    <div className={s.root}>
      <div className={s.card}>
        <div className={`${s.body} ${hide}`}>
          <div className={s.head}>
            <span className={`${s.avatar} ${gray}`}>M</span>
            <div>
              <div className={`${s.name} ${gray}`}>Maya Chen</div>
              <div className={`${s.handle} ${gray}`}>@maya</div>
            </div>
          </div>
          <div className={s.bio}>
            <span className={`${s.line} ${gray}`}>Designer in Berlin.</span>
            <span className={`${s.line} ${gray}`}>Building small tools for teams.</span>
          </div>
          <div className={s.stats}>
            {[
              ['128', 'Posts'],
              ['2.4k', 'Fans'],
              ['312', 'Following'],
            ].map(([n, label]) => (
              <div key={label} className={s.stat}>
                <span className={`${s.num} ${gray}`}>{n}</span>
                <span className={`${s.label} ${gray}`}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        {!skeleton && !loaded && <span className={s.spin} />}
      </div>
      <div className={`${s.caption} ${loaded ? (skeleton ? s.good : s.bad) : ''}`}>
        {!loaded ? 'Loading' : skeleton ? 'Nothing moved' : 'Layout jumped'}
      </div>
    </div>
  );
}

export const Before = () => <Demo skeleton={false} />;
export const After = () => <Demo skeleton />;
