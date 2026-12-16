import Link from 'next/link';
import { getNeighbors } from '@word-for-it/vocabulary';
import s from './word-pager.module.css';

export function WordPager({ slug }: { slug: string }) {
  const { previous, next } = getNeighbors(slug);
  return (
    <nav className={s.pager} aria-label="More words">
      <Link href={`/words/${previous.slug}`} className={s.link}>
        <span className={s.dir}>Previous</span>
        <span className={s.name}>{previous.term}</span>
      </Link>
      <Link href={`/words/${next.slug}`} className={`${s.link} ${s.next}`}>
        <span className={s.dir}>Next</span>
        <span className={s.name}>{next.term}</span>
      </Link>
    </nav>
  );
}
