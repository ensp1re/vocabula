import type { Term } from '../../types/term.ts';

export default {
  slug: 'dark-launch',
  term: 'Dark launch',
  category: 'Shipping',
  definition:
    'Run a new feature in production with real traffic, but keep it hidden from users. You watch its errors and speed first, and show it to users only when it is ready.',
  prompt: {
    before: 'Switch to the new search backend.',
    after:
      'Roll out the new search backend as a dark launch: send a copy of real search traffic to it in the background, keep showing users the old results, and compare errors and response time for 7 days. Go live only if errors stay under 0.5% and it is not slower.',
  },
  effect:
    'The AI sends a copy of live traffic to the new backend and drops its answers. Users never get a slow or broken result, and the team gets real numbers before launch.',
} satisfies Term;
