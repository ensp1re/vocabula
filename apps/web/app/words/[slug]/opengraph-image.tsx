import { ImageResponse } from 'next/og';
import { getTerm, terms } from '@word-for-it/vocabulary';
import { OgCard } from '@/shared/components/og-card/OgCard';

export const alt = 'A word that changes what AI builds';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return terms.map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const term = getTerm((await params).slug)!;
  return new ImageResponse(<OgCard title={term.term} text={term.definition} label={term.category} />, size);
}
