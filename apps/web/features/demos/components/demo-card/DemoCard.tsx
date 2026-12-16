'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Term } from '@word-for-it/vocabulary';
import { Highlight } from '@/shared/components/highlight/Highlight';
import { CategoryIcon } from '@/shared/components/category-icon/CategoryIcon';
import { DemoStage } from '../demo-stage/DemoStage';
import s from './demo-card.module.css';

/** A word with its "with the word" demo playing above it. */
export function DemoCard({ term, range, as: Heading = 'h2' }: {
  term: Term;
  range?: [number, number];
  as?: 'h2' | 'h3';
}) {
  const plate = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Only demos near the screen play, so a long list costs nothing while it is off screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '200px 0px' });
    observer.observe(plate.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <article className={s.card}>
      {/* The demo is a picture here: the whole card is the link, so nothing inside can take focus. */}
      <div ref={plate} className={s.plate} inert>
        <DemoStage slug={term.slug} side="after" play={inView} />
      </div>
      <div className={s.text}>
        <Heading className={s.term}>
          <Link href={`/words/${term.slug}`} className={s.link}>
            <Highlight text={term.term} range={range} />
          </Link>
        </Heading>
        <p className={s.meaning}>{term.definition}</p>
        <p className={s.category}>
          <CategoryIcon category={term.category} size={13} />
          {term.category}
        </p>
      </div>
    </article>
  );
}
