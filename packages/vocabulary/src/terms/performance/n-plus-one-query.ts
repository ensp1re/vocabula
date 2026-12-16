import type { Term } from '../../types/term.ts';

export default {
  slug: 'n-plus-one-query',
  term: 'N+1 query',
  category: 'Performance',
  definition:
    'A common slowdown. The code asks the database for a list of N items with 1 query, then asks again for each item. That is N + 1 queries, where 1 or 2 would do the same job.',
  prompt: {
    before: 'The posts page is slow. It shows 20 posts and the author of each.',
    after:
      'Fix the N+1 query on the posts page: it runs 1 query for 20 posts and 20 more for their authors. Load all the authors in one query by the author IDs, so the page uses 2 queries in total.',
  },
  effect:
    'The AI finds the query that runs inside a loop and replaces it with one query for the whole list. It checks the number of queries after the fix.',
} satisfies Term;
