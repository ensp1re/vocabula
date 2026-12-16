import type { Term } from '../../types/term.ts';

export default {
  slug: 'layered-shadows',
  term: 'Layered shadows',
  category: 'Visual design',
  definition:
    'A shadow made of several soft shadows stacked on top of each other, from a small tight one to a large faint one. It looks like real light. One hard shadow looks flat.',
  prompt: {
    before: 'The shadow on the card looks fake. Make it look better.',
    after:
      'Use layered shadows on the card: three stacked box-shadows. Add a small tight one (1px offset, 2px blur), a medium one (4px offset, 8px blur), and a large faint one (16px offset, 32px blur). Keep each under 12 percent opacity.',
  },
  effect:
    'The AI writes a list of several box-shadow values with growing offset and blur, instead of one. The card looks lifted and soft.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
