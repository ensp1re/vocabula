import type { Term } from '../../types/term.ts';

export default {
  slug: 'idempotency',
  term: 'Idempotency',
  category: 'Systems',
  definition:
    'A request is idempotent when sending it many times has the same result as sending it once. A common way to get this is a unique key that the server remembers.',
  prompt: {
    before: 'The Pay request sometimes times out, so the app sends it again. Make that safe.',
    after:
      'Make the Pay request use idempotency: send a unique idempotency key with each payment. If the server sees the same key again, it returns the first result and does not charge the card a second time. Keep keys for 24 hours.',
  },
  effect:
    'The AI adds a key to the request and a lookup on the server. A retry returns the saved answer instead of running the charge again.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
