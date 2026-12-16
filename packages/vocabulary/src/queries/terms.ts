import { allTerms } from '../terms/index.ts';
import { categories, type CategorySlug } from '../categories/categories.ts';
import type { Term } from '../types/term.ts';

/** All words, A to Z. */
export const terms: Term[] = [...allTerms].sort((a, b) => a.term.localeCompare(b.term));

export function getTerm(slug: string): Term | undefined {
  return terms.find((t) => t.slug === slug);
}

/** The words before and after this one in A to Z order, wrapping around at the ends. */
export function getNeighbors(slug: string): { previous: Term; next: Term } {
  const i = terms.findIndex((t) => t.slug === slug);
  return {
    previous: terms[(i - 1 + terms.length) % terms.length],
    next: terms[(i + 1) % terms.length],
  };
}

/** Other words in the same category. */
export function getRelated(slug: string): Term[] {
  const term = getTerm(slug);
  return terms.filter((t) => t.category === term?.category && t.slug !== slug);
}

export function categorySlug(name: Term['category']): CategorySlug {
  return categories.find((c) => c.name === name)!.slug;
}
