import type { Term } from '../../types/term.ts';

export default {
  slug: 'negative-space',
  term: 'Negative space',
  category: 'Visual design',
  definition:
    'The empty space around and between the things on a page, also called white space. Designers plan it on purpose. Enough empty space around an item makes it easy to see and makes the page calm.',
  prompt: {
    before: 'The product card looks cramped. Make it look better.',
    after:
      'Give the product card more negative space: 28 px padding inside the card, 8 px between the name and the price, and 20 px above the button. Leave the empty space empty. Do not add icons or badges to fill it.',
  },
  effect:
    'The AI adds room around and between the items and leaves some areas empty on purpose. It stops filling every gap with more text, icons, or badges.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
