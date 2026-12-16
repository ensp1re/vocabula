import type { Term } from '../../types/term.ts';

export default {
  slug: 'visual-regression-testing',
  term: 'Visual regression testing',
  category: 'Testing',
  definition:
    'Take a screenshot of a page and compare it with a saved screenshot. If pixels changed, the test fails and shows what changed. It finds layout bugs that other tests do not see.',
  prompt: {
    before: 'I changed the CSS of the pricing card. Make sure nothing broke.',
    after:
      'Add visual regression testing for the pricing card: take screenshots at 375 px and 1280 px, compare each one with the saved image, and fail if more than 0.1% of the pixels change. Save a diff image that marks the changed pixels.',
  },
  effect:
    'The AI adds a step that compares screenshots, not only code checks. A button that moves out of its card now fails the test, and the diff image shows where.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
