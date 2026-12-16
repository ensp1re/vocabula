import type { Term } from '../../types/term.ts';

export default {
  slug: 'scroll-linked-animation',
  term: 'Scroll-linked animation',
  category: 'Motion',
  definition:
    'An animation whose progress follows the scroll position, not a clock. Scroll down and it moves forward. Scroll up and it moves back.',
  prompt: {
    before: 'Make the article page nicer to read.',
    after:
      'Add a scroll-linked animation to the article page: a 3 px bar at the top fills from 0 to 100 percent with the scroll position. The header shrinks from 40 px to 28 px after 20 px of scrolling. Use CSS, not scroll event code.',
  },
  effect:
    'The AI ties the bar and the header size to the scroll position. They stay in step with the scroll, in both directions, with no timer.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
