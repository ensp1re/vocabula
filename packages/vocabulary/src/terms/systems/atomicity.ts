import type { Term } from '../../types/term.ts';

export default {
  slug: 'atomicity',
  term: 'Atomicity',
  category: 'Systems',
  definition:
    'A group of steps either all happen or none of them happen. There is no half-finished state, even if the server crashes in the middle.',
  prompt: {
    before: 'Write a function that moves $50 from account A to account B.',
    after:
      'Write the $50 transfer from account A to account B with atomicity: take $50 from A and add $50 to B in one database transaction. If the server crashes between the two steps, roll back both, so the total money stays the same.',
  },
  effect:
    'The AI wraps both steps in one transaction instead of two separate writes. A crash leaves both balances as they were.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
