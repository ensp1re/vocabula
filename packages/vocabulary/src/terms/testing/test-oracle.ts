import type { Term } from '../../types/term.ts';

export default {
  slug: 'test-oracle',
  term: 'Test oracle',
  category: 'Testing',
  definition:
    'The trusted source that tells a test what the right answer is. The test compares the result of the code with this source. Without one, a test can only check weak things, like "the result is a number".',
  prompt: {
    before: 'Write tests for the sales tax function.',
    after:
      'Write tests for the sales tax function, with a test oracle: the official state tax table. Check the result for $100 in Texas (6.25%), Ohio (5.75%), California (7.25%), and Florida (6%) against the table. Do not only check that the result is a number.',
  },
  effect:
    'The AI takes the expected values from a trusted source and not from the code. A wrong tax rate now fails a test.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
