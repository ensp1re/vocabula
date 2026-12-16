import type { Term } from '../../types/term.ts';

export default {
  slug: 'layout-animation',
  term: 'Layout animation',
  category: 'Motion',
  definition:
    'When the layout changes, the items that move slide to their new places instead of jumping. For example, when an item is removed from a list or the order changes.',
  prompt: {
    before: 'Add a delete button to each row in the list.',
    after:
      'Add a delete button to each row. Use a layout animation: when a row is removed, the rows below slide up to fill the gap over 300 ms with ease-out. They must not jump.',
  },
  effect:
    'The AI measures where each item was and where it ends up, then animates the difference. The rows below glide up and the gap closes smoothly.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
