import type { Term } from '../../types/term.ts';

export default {
  slug: 'shared-element-transition',
  term: 'Shared element transition',
  category: 'Motion',
  definition:
    'An animation where one element moves and resizes from its place on one screen to its place on the next screen. It looks like the same object, so the person sees where it went.',
  prompt: {
    before: 'When I tap a photo, show its detail page.',
    after:
      'When I tap a photo in the grid, open its detail view with a shared element transition: the photo grows and moves from its tile to the detail image position over 500 ms. The other tiles fade out.',
  },
  effect:
    'The AI links the tile and the detail image as one element and animates its position and size. The screen no longer cuts from grid to detail.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
