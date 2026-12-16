import type { Term } from '../../types/term.ts';

export default {
  slug: 'mutation-testing',
  term: 'Mutation testing',
  category: 'Testing',
  definition:
    'A tool puts small bugs in the code on purpose, like changing >= to >, and runs the tests after each one. If the tests still pass, that bug "survived", so the tests would miss it in real life.',
  prompt: {
    before: 'Check that the tests for the age check are good enough.',
    after:
      'Run mutation testing on the age check: change each comparison, number, and return value one at a time, run the tests after each change, list every mutant that survives, and add a test that catches it.',
  },
  effect:
    'The AI checks that the tests catch bugs, not only that they run every line. It adds the missing test, here the exact age 18, instead of reporting 100% coverage.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
