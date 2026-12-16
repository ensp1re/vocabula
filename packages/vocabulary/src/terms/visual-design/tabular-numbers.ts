import type { Term } from '../../types/term.ts';

export default {
  slug: 'tabular-numbers',
  term: 'Tabular numbers',
  category: 'Visual design',
  definition:
    'Digits that all have the same width. In most fonts, a 1 is narrower than an 8. With tabular numbers, a changing number does not shift, and numbers in a column line up.',
  prompt: {
    before: 'The timer jumps around and the prices look uneven. Fix it.',
    after:
      'Use tabular numbers (font-variant-numeric: tabular-nums) on the timer and the price column, so every digit has the same width. Right-align the prices so the decimal points line up.',
  },
  effect:
    'The AI turns on the same-width digit setting, often font-variant-numeric: tabular-nums. Live counters stop jittering, and amounts line up digit by digit.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
