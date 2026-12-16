import type { Term } from '../../types/term.ts';

export default {
  slug: 'type-scale',
  term: 'Type scale',
  category: 'Visual design',
  definition:
    'A fixed set of font sizes, each one a set step bigger than the last, such as 12, 15, 19, and 24 px. Each level of text uses one size from the set.',
  prompt: {
    before: 'The text on the sale page looks flat. Fix the font sizes.',
    after:
      'Use a type scale with a ratio of 1.25 on the sale page: caption 12 px, body 15 px, subheading 19 px, heading 24 px. Use no other font sizes.',
  },
  effect:
    'The AI picks sizes from one ratio instead of guessing each one. Each level is clearly bigger than the one below, so the page reads in order.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
