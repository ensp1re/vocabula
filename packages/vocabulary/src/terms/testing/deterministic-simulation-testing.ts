import type { Term } from '../../types/term.ts';

export default {
  slug: 'deterministic-simulation-testing',
  term: 'Deterministic simulation testing',
  category: 'Testing',
  definition:
    'Run the system inside a simulator that controls time and the network from one starting number, called a seed. A failed run can be played again the same way, every time, with the same seed.',
  prompt: {
    before: 'The order sync fails about 1 run in 1,000, and I cannot make it happen again. Find the bug.',
    after:
      'Test the order sync with deterministic simulation testing: run it in a simulator where the clock and the network delays come from one seed. Try 10,000 seeds, print the seed of every failed run, and make seed 4821 replay the same failure every time.',
  },
  effect:
    'The AI builds a fake clock and a fake network that a seed controls, and does not add retries to the test. A rare bug gets a seed, and the seed brings it back on demand.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
