import type { Term } from '../../types/term.ts';

export default {
  slug: 'flaky-test',
  term: 'Flaky test',
  category: 'Testing',
  definition:
    'A test that sometimes passes and sometimes fails when the code has not changed. The cause is often a fixed wait, which is too short when the computer is slow.',
  prompt: {
    before: 'Write a test that checks the page loads.',
    after:
      'Write a test that checks the page loads, and make sure it is not a flaky test. Do not wait a fixed 100 ms. Wait until the Welcome heading appears, for up to 5 seconds. Run it 50 times: all 50 must pass.',
  },
  effect:
    'The AI waits for the thing the test needs, not for a guessed time. The test gives the same result on every run, so people trust a red result.',
} satisfies Term;
