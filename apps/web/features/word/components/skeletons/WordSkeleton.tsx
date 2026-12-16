import { Skeleton } from '@/shared/components/ui/skeleton/Skeleton';
import article from '../article/word-article.module.css';
import header from '../header/word-header.module.css';
import prompt from '../prompt/prompt-pair.module.css';
import compare from '../compare/compare.module.css';

/** Built from the same style modules as the real page, so nothing jumps when the word arrives. */
export function WordSkeleton() {
  return (
    <div className={article.article} aria-busy aria-label="Loading word">
      <div className={header.header}>
        <Skeleton width={150} height={21} />
        <Skeleton width="min(340px, 70%)" height={50} radius={10} />
        <div className={header.definition}>
          <Skeleton width="92%" height="1.1em" style={{ margin: '0.2em 0' }} />
          <Skeleton width="60%" height="1.1em" style={{ margin: '0.2em 0' }} />
        </div>
      </div>

      <div className={article.section}>
        <Skeleton width={110} height={29} />
        <div className={prompt.pair}>
          <div className={prompt.row}>
            <Skeleton width={110} height={20} />
            <p className={prompt.text}>
              <Skeleton width="70%" height="1.1em" style={{ margin: '0.25em 0' }} />
            </p>
          </div>
          <div className={`${prompt.row} ${prompt.after}`}>
            <Skeleton width={110} height={32} />
            <p className={prompt.text}>
              <Skeleton width="95%" height="1.1em" style={{ margin: '0.25em 0' }} />
              <Skeleton width="55%" height="1.1em" style={{ margin: '0.25em 0' }} />
            </p>
          </div>
        </div>
      </div>

      <div className={article.section}>
        <Skeleton width={160} height={29} />
        <div className={compare.compare}>
          <div className={compare.tabs}>
            <Skeleton height={36} radius={8} style={{ flex: 1 }} />
          </div>
          <div className={compare.frames}>
            {[false, true].map((shown) => (
              <figure key={String(shown)} className={compare.frame} data-shown={shown}>
                <figcaption className={compare.caption}>
                  <Skeleton width={120} height={20} />
                </figcaption>
                <Skeleton className={compare.stage} style={{ width: '100%', height: 'auto' }} />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
