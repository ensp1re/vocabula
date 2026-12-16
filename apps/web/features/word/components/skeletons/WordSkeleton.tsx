import { Skeleton } from '@/shared/components/ui/skeleton/Skeleton';
import stage from '@/features/demos/components/demo-stage/demo-stage.module.css';
import article from '../article/word-article.module.css';
import header from '../header/word-header.module.css';
import prompt from '../prompt/prompt-pair.module.css';
import compare from '../compare/compare.module.css';
import s from './word-skeleton.module.css';

/** Built from the same style modules as the real page, so nothing jumps when the word arrives. */
export function WordSkeleton() {
  return (
    <div className={article.article} aria-busy aria-label="Loading word">
      <div className={header.header}>
        <Skeleton width={150} height={21} />
        <div className={header.title}>
          <Skeleton width="min(380px, 75%)" height="0.85em" style={{ margin: '0.075em 0' }} />
        </div>
        <div className={`${header.definition} ${s.lines}`}>
          <Skeleton width="92%" height="1.1em" style={{ margin: '0.2em 0' }} />
          <Skeleton width="60%" height="1.1em" style={{ margin: '0.2em 0' }} />
          <Skeleton width="40%" height="1.1em" style={{ margin: '0.2em 0' }} className={s.narrowOnly} />
        </div>
      </div>

      <div className={article.section}>
        <div className={article.heading}>
          <Skeleton width={210} height="0.9em" style={{ margin: '0.15em 0' }} />
        </div>
        <div className={compare.compare}>
          <div className={compare.tabs}>
            <Skeleton height={36} radius={4} style={{ flex: 1 }} />
          </div>
          <div className={compare.frames}>
            {[false, true].map((shown) => (
              <figure key={String(shown)} className={compare.frame} data-shown={shown}>
                <figcaption className={compare.caption}>
                  <Skeleton width={120} height={21} />
                </figcaption>
                <Skeleton className={stage.stage} style={{ width: '100%', height: 'auto' }} />
              </figure>
            ))}
          </div>
          <div className={compare.toolbar}>
            <Skeleton width={118} height={32} radius={6} />
          </div>
        </div>
      </div>

      <div className={article.section}>
        <div className={article.heading}>
          <Skeleton width={150} height="0.9em" style={{ margin: '0.15em 0' }} />
        </div>
        <div className={prompt.pair}>
          <div className={prompt.row}>
            <Skeleton width={110} height={20} />
            <p className={`${prompt.text} ${s.lines}`}>
              <Skeleton width="70%" height="1.1em" style={{ margin: '0.25em 0' }} />
              <Skeleton width="45%" height="1.1em" style={{ margin: '0.25em 0' }} className={s.narrowOnly} />
            </p>
          </div>
          <div className={`${prompt.row} ${prompt.after}`}>
            <Skeleton width={110} height={32} />
            <p className={`${prompt.text} ${s.lines}`}>
              <Skeleton width="95%" height="1.1em" style={{ margin: '0.25em 0' }} />
              <Skeleton width="55%" height="1.1em" style={{ margin: '0.25em 0' }} />
              <Skeleton width="90%" height="1.1em" style={{ margin: '0.25em 0' }} className={s.narrowOnly} />
              <Skeleton width="70%" height="1.1em" style={{ margin: '0.25em 0' }} className={s.narrowOnly} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
