import type { Term } from '../../types/term.ts';

export default {
  slug: 'single-source-of-truth',
  term: 'Single source of truth',
  category: 'Code design',
  definition:
    'Each piece of data is stored in exactly one place, and every other part reads it from there. Copies cannot drift apart, so they never disagree.',
  prompt: {
    before: 'Show the cart count in the header and on the cart page.',
    after:
      'Show the cart count in the header and on the cart page, with a single source of truth. Keep the items in one cart store. The header badge and the page count both read from it, and neither keeps its own copy.',
  },
  effect:
    'The AI keeps one store and makes every view read from it. It does not copy the value into each part.',
} satisfies Term;
