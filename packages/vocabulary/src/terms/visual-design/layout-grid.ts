import type { Term } from '../../types/term.ts';

export default {
  slug: 'layout-grid',
  term: 'Layout grid',
  category: 'Visual design',
  definition:
    'A set of equal columns with fixed gaps between them (gutters) and fixed space at the sides (margins). Every block on the page starts and ends on a column edge, so the page looks ordered.',
  prompt: {
    before: 'Lay out the landing page so it looks tidy.',
    after:
      'Place the landing page on a 12-column layout grid with 24 px gutters and 48 px side margins on desktop. The hero text spans 8 columns and the image 4. The three feature cards span 4 columns each. Every block starts and ends on a column edge.',
  },
  effect:
    'The AI sets up the columns first and then gives each block a whole number of columns. Edges line up from row to row, and the gaps between blocks are all the same.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
