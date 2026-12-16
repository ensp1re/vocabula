'use client';

import { useEffect, useState } from 'react';
import { categories, terms as allTerms, type Term } from '@word-for-it/vocabulary';
import { matchTerms } from '@/shared/utils/search/match-terms';
import { Icon } from '@/shared/components/icons/Icon';
import { CategoryIcon } from '@/shared/components/category-icon/CategoryIcon';
import { site } from '@/shared/config/site';
import { DemoCard } from '@/features/demos/components/demo-card/DemoCard';
import s from './word-browser.module.css';

export function WordBrowser({ terms }: { terms: Term[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  // Keep the filter in the URL, so Back from a word returns to the same list.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get('q') ?? '');
    setCategory(params.get('category') ?? '');
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (category) params.set('category', category);
    const qs = params.toString();
    history.replaceState(history.state, '', qs ? `?${qs}` : location.pathname);
  }, [query, category]);

  const inCategory = category ? terms.filter((t) => categories.find((c) => c.slug === category)?.name === t.category) : terms;
  const matches = matchTerms(inCategory, query);

  return (
    <section aria-label="All words">
      <div className={s.toolbar}>
        <label className={s.search}>
          <Icon name="search" size={16} />
          <span className="sr-only">Filter words</span>
          <input
            type="search"
            placeholder={`Filter ${terms.length} words`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>
        <CategoryTabs value={category} onSelect={setCategory} />
      </div>

      <p className="sr-only" aria-live="polite">
        {matches.length} {matches.length === 1 ? 'word' : 'words'} shown
      </p>

      {matches.length ? (
        <ul className={s.grid}>
          {matches.map(({ term, range }) => (
            <li key={term.slug}>
              <DemoCard term={term} range={range} />
            </li>
          ))}
        </ul>
      ) : (
        <div className={s.empty}>
          <p>No word matches “{query}” yet.</p>
          <a href={site.newWordIssueUrl} className={s.emptyLink}>
            Suggest it on GitHub <Icon name="arrowUpRight" size={14} />
          </a>
        </div>
      )}
    </section>
  );
}

/** The skeleton renders this too, so the loading toolbar has the same size as the real one. */
export function CategoryTabs({ value, onSelect }: { value: string; onSelect?: (slug: string) => void }) {
  return (
    <div className={s.tabs} role="group" aria-label="Category">
      <button type="button" aria-pressed={!value} onClick={() => onSelect?.('')}>
        All <span className={s.count}>{allTerms.length}</span>
      </button>
      {categories.map((c) => (
        <button key={c.slug} type="button" aria-pressed={value === c.slug} onClick={() => onSelect?.(c.slug)}>
          <CategoryIcon category={c.name} size={14} />
          {c.name} <span className={s.count}>{allTerms.filter((t) => t.category === c.name).length}</span>
        </button>
      ))}
    </div>
  );
}
