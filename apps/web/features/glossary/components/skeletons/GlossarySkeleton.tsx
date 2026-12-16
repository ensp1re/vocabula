import { terms } from '@word-for-it/vocabulary';
import { Skeleton } from '@/shared/components/ui/skeleton/Skeleton';
import stage from '@/features/demos/components/demo-stage/demo-stage.module.css';
import card from '@/features/demos/components/demo-card/demo-card.module.css';
import { GlossaryIntro } from '../intro/GlossaryIntro';
import list from '../word-browser/word-browser.module.css';

/** Same blocks and sizes as the home page, built from its own style modules. */
export function GlossarySkeleton() {
  return (
    <div aria-busy aria-label="Loading words">
      {/* The intro never changes, so it shows for real while the list loads. */}
      <GlossaryIntro count={terms.length} />
      <div className={list.toolbar}>
        <Skeleton className={list.search} height={42} radius={6} />
        <div className={list.tabs}>
          {[64, 120, 112, 150, 104].map((w) => (
            <Skeleton key={w} width={w} height={36} radius={6} />
          ))}
        </div>
      </div>
      <ul className={list.grid}>
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className={card.card}>
            <Skeleton className={stage.stage} style={{ width: '100%', height: 'auto' }} />
            <div className={card.text}>
              <div className={card.term}>
                <Skeleton width="55%" height="1em" style={{ margin: '0.08em 0' }} />
              </div>
              <div className={card.meaning} style={{ display: 'grid' }}>
                <Skeleton width="100%" height="1.1em" style={{ margin: '0.2em 0' }} />
                <Skeleton width="75%" height="1.1em" style={{ margin: '0.2em 0' }} />
              </div>
              <Skeleton width={90} height={20} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
