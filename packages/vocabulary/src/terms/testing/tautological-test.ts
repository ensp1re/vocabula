import type { Term } from '../../types/term.ts';

export default {
  slug: 'tautological-test',
  term: 'Tautological test',
  category: 'Testing',
  definition:
    'A test that cannot fail, because it checks the code against itself. For example, it gets the expected value from the same function it tests. It passes even when the code is wrong.',
  prompt: {
    before: 'Write tests for the discount function.',
    after:
      'Write tests for the discount function, with no tautological test: every expected value must be a fixed number from the pricing rules, like $50 with 20% off is $40, never a value that the code under test computes.',
  },
  effect:
    'The AI takes expected values from the rules, not from the code. A wrong formula now fails a test instead of being copied into it.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
