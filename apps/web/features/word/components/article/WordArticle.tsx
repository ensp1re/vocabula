import type { Term } from '@word-for-it/vocabulary';
import { Icon } from '@/shared/components/icons/Icon';
import { WordHeader } from '../header/WordHeader';
import { PromptPair } from '../prompt/PromptPair';
import { Compare } from '../compare/Compare';
import { RelatedWords } from '../related/RelatedWords';
import { WordPager } from '../pager/WordPager';
import s from './word-article.module.css';

export function WordArticle({ term }: { term: Term }) {
  return (
    <article className={s.article}>
      <WordHeader term={term} />

      <section className={s.section} aria-labelledby="see-it">
        <h2 id="see-it" className={s.heading}>See the difference</h2>
        <Compare slug={term.slug} />
      </section>

      <section className={s.section} aria-labelledby="in-a-prompt">
        <h2 id="in-a-prompt" className={s.heading}>In a prompt</h2>
        <PromptPair term={term} />
      </section>

      <section className={s.section} aria-labelledby="what-changes">
        <h2 id="what-changes" className={s.heading}>What changes</h2>
        <p className={s.body}>{term.effect}</p>
        {term.source && (
          <a href={term.source.url} className={s.source} target="_blank" rel="noreferrer">
            Source: {term.source.label} <Icon name="arrowUpRight" size={13} />
          </a>
        )}
      </section>

      <section className={s.section} aria-labelledby="related">
        <h2 id="related" className={s.heading}>More {term.category.toLowerCase()} words</h2>
        <RelatedWords slug={term.slug} />
      </section>

      <WordPager slug={term.slug} />
    </article>
  );
}
