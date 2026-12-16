import type { Term } from '../../types/term.ts';

export default {
  slug: 'deadlock-freedom',
  term: 'Deadlock freedom',
  category: 'Systems',
  definition:
    'The guarantee that two or more workers can never end up waiting on each other forever. A common way to get it is to make every worker take locks in the same order.',
  prompt: {
    before: 'Make these two jobs safe to run at the same time. They both update account A and account B.',
    after:
      'Make these two jobs safe to run at the same time, with deadlock freedom: always take the lock for account A before the lock for account B, in every job, so they can never wait on each other in a circle.',
  },
  effect:
    'The AI fixes the order in which locks are taken, instead of adding locks at random. One job may wait for a short time, but the jobs never freeze each other.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
