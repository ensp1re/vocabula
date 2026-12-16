import type { Term } from '../../types/term.ts';

export default {
  slug: 'bento-grid',
  term: 'Bento grid',
  category: 'Visual design',
  definition:
    'A layout of tiles in different sizes that fit together in one grid, like the boxes in a bento lunch box. The biggest tile holds the most important item.',
  prompt: {
    before: 'Show our five features on the landing page.',
    after:
      'Show the five features as a bento grid on a 3-column grid. Put the main feature in one large tile, 2 columns wide and 2 rows tall, and fit the other four tiles around it. Stack the tiles on phones.',
  },
  effect:
    'The AI builds a grid where tiles span several columns and rows, instead of equal boxes in a list. The size of each tile shows how much it matters.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
