import type { Term } from '../../types/term.ts';

export default {
  slug: 'tracking',
  term: 'Tracking',
  category: 'Visual design',
  definition:
    'The same change in space between all the letters of a word or line. Kerning changes one pair of letters, but tracking changes every pair by the same amount. Small text in capital letters needs more of it, and big headings often need a little less.',
  prompt: {
    before: 'The small label in capital letters looks squashed, and the big heading looks loose. Fix the text.',
    after:
      'Fix the tracking with letter-spacing: 0.12em on the 11 px all-caps label, -0.02em on the 26 px heading, and 0 on the body text. Set it on each text style, not on single letters.',
  },
  effect:
    'The AI sets letter-spacing in em on whole text styles, so the spacing grows with the font size. It adds space to small capital text and takes a little away from large headings.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
