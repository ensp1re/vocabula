'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { categories, terms } from '@word-for-it/vocabulary';
import { CategoryIcon } from '@/shared/components/category-icon/CategoryIcon';
import s from './word-sidebar.module.css';

export function WordSidebar() {
  const pathname = usePathname();
  return (
    <nav aria-label="All words" className={s.nav}>
      {categories.map((c) => (
        <section key={c.slug} className={s.section}>
          <h2 className={s.heading}>
            <CategoryIcon category={c.name} size={14} />
            {c.name}
          </h2>
          <ul className={s.list}>
            {terms
              .filter((t) => t.category === c.name)
              .map((t) => {
                const href = `/words/${t.slug}`;
                return (
                  <li key={t.slug}>
                    <Link href={href} className={s.link} aria-current={pathname === href ? 'page' : undefined}>
                      {t.term}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </nav>
  );
}
