import type { Term } from '../../types/term.ts';

export default {
  slug: 'thumb-zone',
  term: 'Thumb zone',
  category: 'Interface',
  definition:
    'The part of a phone screen that a thumb reaches easily when one hand holds the phone. It is the bottom of the screen and the side near the thumb. The top corners are hard to reach.',
  prompt: {
    before: 'Make the app easier to use with one hand.',
    after:
      'Design for the thumb zone. Put the main action, "Post", in a 56 by 44 px button at the bottom of the screen, inside the easy-reach area. Keep rare actions at the top.',
  },
  effect:
    'The AI moves the main controls to the bottom of the screen, where the thumb rests. It keeps rare actions at the top.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
