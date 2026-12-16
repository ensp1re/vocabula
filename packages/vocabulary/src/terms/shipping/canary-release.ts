import type { Term } from '../../types/term.ts';

export default {
  slug: 'canary-release',
  term: 'Canary release',
  category: 'Shipping',
  definition:
    'Send a new version to a small share of users first, like 5%, and watch the error rate. If errors go up, roll back before most users ever see the problem.',
  prompt: {
    before: 'Deploy the new version of the API.',
    after:
      'Deploy the new API version as a canary release: send 5% of traffic to it for 30 minutes, compare its error rate with the old version, roll back on its own if errors go above 1%, and only then move to 25%, 50%, and 100%.',
  },
  effect:
    'The AI sets up the rollout in steps, with a check and an automatic rollback at each step. A bad version reaches a few users, not all of them.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
