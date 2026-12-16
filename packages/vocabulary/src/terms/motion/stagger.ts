import type { Term } from '../../types/term.ts';

export default {
  slug: 'stagger',
  term: 'Stagger',
  category: 'Motion',
  definition:
    'Start a group of animations one after another, with a small delay between them, instead of all at once. The eye can follow the order.',
  prompt: {
    before: 'Animate the list when it loads.',
    after:
      'Animate the list when it loads with a stagger: each of the 5 items fades in and slides up 8 px over 400 ms, and starts 50 ms after the item before it.',
  },
  effect:
    'The AI gives each item its own delay, based on its position in the list. The items appear in a wave, not as one block.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
