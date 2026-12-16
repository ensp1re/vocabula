import Link from 'next/link';
import { getRelated } from '@word-for-it/vocabulary';
import { Icon } from '@/shared/components/icons/Icon';
import s from './related-words.module.css';

export function RelatedWords({ slug }: { slug: string }) {
  const related = getRelated(slug);
  if (!related.length) return null;
  return (
    <ul className={s.list}>
      {related.map((t) => (
        <li key={t.slug}>
          <Link href={`/words/${t.slug}`} className={s.link}>
            <span className={s.text}>
              <span className={s.term}>{t.term}</span>
              <span className={s.meaning}>{t.definition}</span>
            </span>
            <Icon name="chevronRight" size={16} className={s.chevron} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
