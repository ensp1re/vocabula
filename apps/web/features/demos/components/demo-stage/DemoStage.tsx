'use client';

import { Suspense, useEffect, useState } from 'react';
import { Skeleton } from '@/shared/components/ui/skeleton/Skeleton';
import { getDemo } from '../../registry/demo-registry';
import s from './demo-stage.module.css';

/** The 4:3 box a demo plays in. Until the demo can play, it shows the loading sweep at the same size. */
export function DemoStage({ slug, side, play = true, className }: {
  slug: string;
  side: 'before' | 'after';
  play?: boolean;
  className?: string;
}) {
  // The server must not render the demo: its CSS comes with its code, so server HTML would
  // show the demo unstyled until that code loads. In the browser, lazy() waits for both.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const demo = getDemo(slug);
  const Demo = demo && (side === 'before' ? demo.Before : demo.After);
  return (
    <div className={[s.stage, className].filter(Boolean).join(' ')}>
      {Demo && (play && mounted ? (
        <Suspense fallback={<Skeleton className={s.skeleton} />}>
          <Demo />
        </Suspense>
      ) : (
        <Skeleton className={s.skeleton} />
      ))}
    </div>
  );
}
