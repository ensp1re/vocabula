import type { Term } from '../../types/term.ts';

export default {
  slug: 'golden-testing',
  term: 'Golden testing',
  category: 'Testing',
  definition:
    'Save a known good output, the golden file, and compare every new output to it. Any difference fails the test and shows the exact lines that changed.',
  prompt: {
    before: 'Add tests for the receipt printer.',
    after:
      'Add golden testing for the receipt printer: print 5 sample orders to text, save each output as a golden file, and fail with a line diff when any output changes. Add one command to update the golden files on purpose.',
  },
  effect:
    'The AI checks the whole output, not only that the code ran. A change nobody meant to make shows up as a diff, for example a missing tax line.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
