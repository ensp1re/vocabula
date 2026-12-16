import type { Term } from '../../types/term.ts';

export default {
  slug: 'spacing-scale',
  term: 'Spacing scale',
  category: 'Visual design',
  definition:
    'A short, fixed list of gap sizes, such as 4, 8, 16, and 24 px. Every margin and padding uses one of them, so the spacing looks even and planned.',
  prompt: {
    before: 'Fix the spacing on the sign-up card. It looks messy.',
    after:
      'Use a spacing scale of 4, 8, 16, and 24 px on the sign-up card. Use 4 px between title and subtitle, 24 px before the fields, 8 px between the fields, and 16 px before the button. No other gap values.',
  },
  effect:
    'The AI replaces one-off pixel values with steps from the scale, often as named tokens. Gaps repeat, so the layout looks even and is easy to change.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
