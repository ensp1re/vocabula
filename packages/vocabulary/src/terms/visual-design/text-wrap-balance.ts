import type { Term } from '../../types/term.ts';

export default {
  slug: 'text-wrap-balance',
  term: 'Text wrap balance',
  category: 'Visual design',
  definition:
    'A CSS setting that evens out the length of the lines in a short block of text. It stops a single word from sitting alone on the last line.',
  prompt: {
    before: 'The card title has one word alone on the second line. Fix it.',
    after:
      'Use text wrap balance (text-wrap: balance) on the card heading. It wraps to two lines, and the two lines should have about the same length, with no single word alone on the last one.',
  },
  effect:
    'The AI adds text-wrap: balance to headings and other short text. The lines get about the same length, and no word is left alone at the end.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
