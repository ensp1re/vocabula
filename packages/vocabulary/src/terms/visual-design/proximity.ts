import type { Term } from '../../types/term.ts';

export default {
  slug: 'proximity',
  term: 'Proximity',
  category: 'Visual design',
  definition:
    'Things that belong together sit close together. Things that are separate sit farther apart. People read the space between items as a sign of what is related.',
  prompt: {
    before: 'The form is confusing. Fix the layout.',
    after:
      'Fix the form with proximity: put each label 4 px above its own field, and leave 16 px between one label-and-field pair and the next. The gap above a label must be bigger than the gap below it.',
  },
  effect:
    'The AI makes the gap around each label unequal. The label moves close to its own field and away from the field above, so it is clear which field it names.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
