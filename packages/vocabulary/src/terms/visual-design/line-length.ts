import type { Term } from '../../types/term.ts';

export default {
  slug: 'line-length',
  term: 'Line length',
  category: 'Visual design',
  definition:
    'The number of characters in one line of text. About 45 to 75 characters is easy to read. Longer lines make it hard to find the start of the next line.',
  prompt: {
    before: 'Make the article text easier to read.',
    after:
      'Set the line length of the article text to about 60 characters (max-width: 60ch) and center the column. Do not let the text run the full width of the page.',
  },
  effect:
    'The AI caps the width of text blocks, usually with max-width in ch units (1ch is about the width of one character), instead of letting them fill the page.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
