import { getRelated } from '@word-for-it/vocabulary';
import { DemoCard } from '@/features/demos/components/demo-card/DemoCard';
import s from './related-words.module.css';

export function RelatedWords({ slug }: { slug: string }) {
  const related = getRelated(slug);
  if (!related.length) return null;
  return (
    <ul className={s.list}>
      {related.map((t) => (
        <li key={t.slug}>
          <DemoCard term={t} as="h3" />
        </li>
      ))}
    </ul>
  );
}
