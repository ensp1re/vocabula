import type { Term } from '../../types/term.ts';

export default {
  slug: 'preemptive-pluralization',
  term: 'Preemptive pluralization',
  category: 'Code design',
  definition:
    'Making a field a list from the start, even when there is only one item today. For example, store addresses, not address. Adding a second item later is then a small change.',
  prompt: {
    before: 'Add an address to the user profile.',
    after:
      'Add addresses to the user profile, using preemptive pluralization. Store a list of addresses on each user, even though every user has one today. Show the first address on the profile page. A second address later should need no change to the stored data.',
  },
  effect:
    'The AI makes the field a list and reads the first item for now. Adding a second item later touches few files and does not change the stored data.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
