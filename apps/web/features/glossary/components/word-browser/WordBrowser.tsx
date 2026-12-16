'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { categories, type Term } from '@word-for-it/vocabulary';
import { matchTerms } from '@/shared/utils/search/match-terms';
import { Highlight } from '@/shared/components/highlight/Highlight';
import { Icon } from '@/shared/components/icons/Icon';
import { CategoryIcon } from '@/shared/components/category-icon/CategoryIcon';
import { Tag } from '@/shared/components/ui/tag/Tag';
import { site } from '@/shared/config/site';
import { groupByLetter } from '../../utils/group-by-letter';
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
  const groups = groupByLetter(matches, (m) => m.term.term);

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
        <div className={s.tabs} role="group" aria-label="Category">
          <button type="button" aria-pressed={!category} onClick={() => setCategory('')}>
            All <span className={s.count}>{terms.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c.slug} type="button" aria-pressed={category === c.slug} onClick={() => setCategory(c.slug)}>
              <CategoryIcon category={c.name} size={14} />
              {c.name} <span className={s.count}>{terms.filter((t) => t.category === c.name).length}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {matches.length} {matches.length === 1 ? 'word' : 'words'} shown
      </p>

      {groups.length ? (
        <div className={s.groups}>
          {groups.map(([letter, items]) => (
            <section key={letter} className={s.group} aria-labelledby={`letter-${letter}`}>
              <h2 id={`letter-${letter}`} className={s.letter}>{letter}</h2>
              <ul className={s.rows}>
                {items.map(({ term, range }) => (
                  <li key={term.slug}>
                    <Link href={`/words/${term.slug}`} className={s.row}>
                      <span className={s.text}>
                        <span className={s.term}>
                          <Highlight text={term.term} range={range} />
                        </span>
                        <span className={s.meaning}>{term.definition}</span>
                      </span>
                      <span className={s.meta}>
                        <Tag>
                          <CategoryIcon category={term.category} size={13} />
                          {term.category}
                        </Tag>
                        <Icon name="chevronRight" size={18} className={s.chevron} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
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
