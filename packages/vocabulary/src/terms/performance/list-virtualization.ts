import type { Term } from '../../types/term.ts';

export default {
  slug: 'list-virtualization',
  term: 'List virtualization',
  category: 'Performance',
  definition:
    'Draw only the rows you can see, and reuse them as the person scrolls. The list may have 10,000 items, but the page holds only about a dozen rows.',
  prompt: {
    before: 'The list of 10,000 rows is slow to scroll. Make it smooth.',
    after:
      'Use list virtualization for the 10,000 rows: keep about 12 row elements in the page (the visible rows plus a few extra), reuse them while scrolling, and show a "rows in page" counter so I can check it.',
  },
  effect:
    'The AI renders only the rows near the screen and moves them as the list scrolls. The page stays small, however long the list is.',
} satisfies Term;
