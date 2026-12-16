import type { Term } from '../../types/term.ts';

export default {
  slug: 'end-to-end-test',
  term: 'End-to-end test',
  category: 'Testing',
  definition:
    'A test that uses the whole app the way a user does, from the first click to the final result. It runs the real screens and the real server, so it finds problems between the parts.',
  prompt: {
    before: 'Test the checkout.',
    after:
      'Add an end-to-end test for the checkout. In a real browser, open the shop, add one item, enter the test card 4242 4242 4242 4242, click Pay, and check that the order page says Paid. Do not mock any part.',
  },
  effect:
    'The AI tests the full path with clicks, not only each part alone. A Pay button that is not connected now fails a test before customers see it.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
