import type { Term } from '@word-for-it/vocabulary';

export interface Match {
  term: Term;
  /** Where the query sits in the word's name, for highlighting. */
  range?: [start: number, end: number];
}

/** Words that match the query, best match first. An empty query returns every word. */
export function matchTerms(terms: Term[], query: string): Match[] {
  const q = query.trim().toLowerCase();
  if (!q) return terms.map((term) => ({ term }));

  const scored: { match: Match; score: number }[] = [];
  for (const term of terms) {
    const name = term.term.toLowerCase();
    const at = name.indexOf(q);
    let score = 0;
    if (name.startsWith(q)) score = 100;
    else if (name.split(/\s+/).some((w) => w.startsWith(q))) score = 80;
    else if (at >= 0) score = 60;
    else if (term.definition.toLowerCase().includes(q)) score = 30;
    else if (term.category.toLowerCase().includes(q)) score = 20;
    else if (term.prompt.after.toLowerCase().includes(q)) score = 10;
    if (score) scored.push({ score, match: { term, range: at >= 0 ? [at, at + q.length] : undefined } });
  }
  return scored.sort((a, b) => b.score - a.score || a.match.term.term.localeCompare(b.match.term.term)).map((x) => x.match);
}
