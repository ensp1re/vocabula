import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTerm, terms } from '@word-for-it/vocabulary';
import { site } from '@/shared/config/site';
import { JsonLd } from '@/shared/components/json-ld/JsonLd';
import { WordArticle } from '@/features/word/components/article/WordArticle';

export const dynamicParams = false;

export function generateStaticParams() {
  return terms.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<'/words/[slug]'>): Promise<Metadata> {
  const term = getTerm((await params).slug);
  if (!term) return {};
  return {
    title: term.term,
    description: term.definition,
    alternates: { canonical: `/words/${term.slug}` },
  };
}

export default async function WordPage({ params }: PageProps<'/words/[slug]'>) {
  const term = getTerm((await params).slug);
  if (!term) notFound();
  const url = `${site.url}/words/${term.slug}`;
  return (
    <>
      <WordArticle term={term} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'DefinedTerm',
              name: term.term,
              description: term.definition,
              url,
              inDefinedTermSet: { '@type': 'DefinedTermSet', name: site.name, url: site.url },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Words', item: site.url },
                { '@type': 'ListItem', position: 2, name: term.term, item: url },
              ],
            },
          ],
        }}
      />
    </>
  );
}
