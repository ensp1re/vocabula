import Link from 'next/link';
import { categorySlug, type Term } from '@word-for-it/vocabulary';
import { Icon } from '@/shared/components/icons/Icon';
import s from './word-header.module.css';

export function WordHeader({ term }: { term: Term }) {
  return (
    <header className={s.header}>
      <nav aria-label="Breadcrumb">
        <ol className={s.crumbs}>
          <li><Link href="/">Words</Link></li>
          <li aria-hidden><Icon name="chevronRight" size={14} /></li>
          <li><Link href={`/?category=${categorySlug(term.category)}`}>{term.category}</Link></li>
        </ol>
      </nav>
      <h1 className={s.title}>{term.term}</h1>
      <p className={s.definition}>{term.definition}</p>
    </header>
  );
}
