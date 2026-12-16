import { Skeleton } from '@/shared/components/ui/skeleton/Skeleton';
import intro from '../intro/glossary-intro.module.css';
import list from '../word-browser/word-browser.module.css';

/** Same blocks and sizes as the home page list. */
export function GlossarySkeleton() {
  return (
    <div aria-busy aria-label="Loading words">
      <div className={intro.intro}>
        <Skeleton width="min(560px, 90%)" height="clamp(72px, 12vw, 130px)" radius={12} />
        <Skeleton width="min(600px, 100%)" height={56} />
      </div>
      <div className={list.toolbar}>
        <Skeleton className={list.search} height={42} radius={10} />
        <div className={list.tabs}>
          {[64, 120, 112, 150, 104].map((w) => (
            <Skeleton key={w} width={w} height={36} radius={999} />
          ))}
        </div>
      </div>
      {[2, 3, 1].map((rows, g) => (
        <div key={g} className={list.group}>
          <Skeleton width={18} height={26} style={{ marginTop: 18 }} />
          <div>
            {Array.from({ length: rows }, (_, r) => (
              <div key={r} className={list.row}>
                <span className={list.text}>
                  <Skeleton width="min(200px, 60%)" height={24} />
                  <Skeleton width="90%" height={20} />
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
