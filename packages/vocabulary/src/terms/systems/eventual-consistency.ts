import type { Term } from '../../types/term.ts';

export default {
  slug: 'eventual-consistency',
  term: 'Eventual consistency',
  category: 'Systems',
  definition:
    'Copies of the same data on different servers may differ for a short time. If nobody changes the data, all copies end up the same.',
  prompt: {
    before: 'A user likes a post, reloads, and the like is gone. Fix it.',
    after:
      'The like count lives on 3 replicas (copies on different servers), so design for eventual consistency. Keep showing the user\'s own like after a reload, even if a replica is behind. The replicas should agree within about 2 seconds.',
  },
  effect:
    'The AI stops assuming every server is up to date. It keeps the user\'s own change on screen and lets the other copies catch up.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
