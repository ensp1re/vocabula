import { terms } from '@word-for-it/vocabulary';
import { site } from '@/shared/config/site';
import { PageContainer } from '@/shared/components/layout/page-container/PageContainer';
import { JsonLd } from '@/shared/components/json-ld/JsonLd';
import { GlossaryIntro } from '@/features/glossary/components/intro/GlossaryIntro';
import { WordBrowser } from '@/features/glossary/components/word-browser/WordBrowser';

export default function Home() {
  return (
    <PageContainer>
      <GlossaryIntro count={terms.length} />
      <WordBrowser terms={terms} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          name: site.name,
          description: site.description,
          url: site.url,
          hasDefinedTerm: terms.map((t) => ({
            '@type': 'DefinedTerm',
            name: t.term,
            description: t.definition,
            url: `${site.url}/words/${t.slug}`,
          })),
        }}
      />
    </PageContainer>
  );
}
