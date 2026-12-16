import type { Term } from '../../types/term.ts';

export default {
  slug: 'starvation',
  term: 'Starvation',
  category: 'Systems',
  definition:
    'A job is ready to run, but it never gets its turn, because other jobs always go first. It waits forever.',
  prompt: {
    before: 'Add priorities to my job queue so urgent jobs run first.',
    after:
      'Add priorities to my job queue, and prevent starvation: when urgent jobs keep arriving, a low-priority job must still run. Use aging: raise a job’s priority by one level for every 10 seconds it waits.',
  },
  effect:
    'The AI adds a rule that raises a job’s priority as it waits (aging), or keeps some capacity for low jobs. Low-priority work now runs in the end.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
