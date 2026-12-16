'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { terms } from '@word-for-it/vocabulary';
import { matchTerms } from '@/shared/utils/search/match-terms';
import { Highlight } from '@/shared/components/highlight/Highlight';
import { Icon } from '@/shared/components/icons/Icon';
import { CategoryIcon } from '@/shared/components/category-icon/CategoryIcon';
import { Kbd } from '@/shared/components/ui/kbd/Kbd';
import s from './search-palette.module.css';

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
}

export function SearchPalette() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [mod, setMod] = useState('⌘');

  const results = matchTerms(terms, query);

  function open() {
    setQuery('');
    setActive(0);
    dialog.current?.showModal();
    input.current?.focus();
  }

  function go(slug: string) {
    dialog.current?.close();
    router.push(`/words/${slug}`);
  }

  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) setMod('Ctrl');
    function onKey(e: KeyboardEvent) {
      const combo = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      if (combo || (e.key === '/' && !isTyping(e.target))) {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function onInputKey(e: React.KeyboardEvent) {
    if (!results.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(results[active].term.slug);
    }
  }

  return (
    <>
      <button type="button" className={s.trigger} onClick={open} aria-label="Search words">
        <Icon name="search" size={16} />
        <span className={s.triggerLabel}>Search words</span>
        <span className={s.triggerKeys}>
          <Kbd>{mod}</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>

      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label="Search words"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      >
        <div className={s.panel}>
          <div className={s.field}>
            <Icon name="search" size={18} />
            <input
              ref={input}
              className={s.input}
              placeholder="Type a word or what you want to build"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={results.length ? `${listId}-${active}` : undefined}
              autoComplete="off"
              spellCheck={false}
            />
          </div>

          {results.length ? (
            <ul ref={list} id={listId} role="listbox" className={s.list} aria-label="Words">
              {results.map(({ term, range }, i) => (
                <li
                  key={term.slug}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={s.option}
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(term.slug)}
                >
                  <span className={s.optionIcon}>
                    <CategoryIcon category={term.category} />
                  </span>
                  <span className={s.optionText}>
                    <span className={s.optionTerm}>
                      <Highlight text={term.term} range={range} />
                    </span>
                    <span className={s.optionMeaning}>{term.definition}</span>
                  </span>
                  <span className={s.optionEnter}>
                    <Icon name="enter" size={14} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.empty}>No word matches “{query}”.</p>
          )}

          <footer className={s.hints}>
            <span><Kbd>↑</Kbd><Kbd>↓</Kbd> move</span>
            <span><Kbd>Enter</Kbd> open</span>
            <span><Kbd>Esc</Kbd> close</span>
          </footer>
        </div>
      </dialog>
    </>
  );
}
