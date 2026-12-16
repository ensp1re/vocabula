'use client';

import { Suspense, useState } from 'react';
import { Icon } from '@/shared/components/icons/Icon';
import { Button } from '@/shared/components/ui/button/Button';
import { Skeleton } from '@/shared/components/ui/skeleton/Skeleton';
import { site } from '@/shared/config/site';
import { getDemo } from '@/features/demos/registry/demo-registry';
import s from './compare.module.css';

const sides = [
  { id: 'before', label: 'Without the word' },
  { id: 'after', label: 'With the word' },
] as const;

export function Compare({ slug }: { slug: string }) {
  const demo = getDemo(slug);
  const [shown, setShown] = useState<'before' | 'after'>('after');
  const [run, setRun] = useState(0);

  if (!demo) {
    return (
      <div className={s.none}>
        <p>No demo for this word yet.</p>
        <a href={site.contributingUrl}>
          Add a demo <Icon name="arrowUpRight" size={14} />
        </a>
      </div>
    );
  }

  return (
    <div className={s.compare}>
      {/* On narrow screens only one side fits, so the sides become tabs. */}
      <div className={s.tabs} role="tablist" aria-label="Show result">
        {sides.map((side) => (
          <button
            key={side.id}
            type="button"
            role="tab"
            aria-selected={shown === side.id}
            onClick={() => setShown(side.id)}
          >
            {side.label}
          </button>
        ))}
      </div>

      <div className={s.frames}>
        {sides.map((side) => {
          const Demo = side.id === 'before' ? demo.Before : demo.After;
          return (
            <figure key={side.id} className={s.frame} data-side={side.id} data-shown={shown === side.id}>
              <figcaption className={s.caption}>
                {side.label}
              </figcaption>
              <div className={s.stage}>
                <Suspense fallback={<Skeleton className={s.stageSkeleton} />}>
                  <Demo key={run} />
                </Suspense>
              </div>
            </figure>
          );
        })}
      </div>

      <div className={s.toolbar}>
        <Button size="sm" onClick={() => setRun((r) => r + 1)}>
          <Icon name="replay" size={14} />
          Replay both
        </Button>
      </div>
    </div>
  );
}
