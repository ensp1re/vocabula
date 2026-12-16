import type { Term } from '../../types/term.ts';

export default {
  slug: 'interruptible-animation',
  term: 'Interruptible animation',
  category: 'Motion',
  definition:
    'An animation that can be stopped or reversed at any moment. It then continues from where it is now, not from the start or the end.',
  prompt: {
    before: 'Add a drawer that opens and closes when I click the menu button.',
    after:
      'Add a drawer that opens and closes from the menu button. Make it an interruptible animation: if the user clicks again halfway, it reverses from its current position, with no jump and no waiting.',
  },
  effect:
    'The AI uses transitions or springs that read the current position, and it does not block clicks while the animation runs. A fast second click gets an answer at once.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
