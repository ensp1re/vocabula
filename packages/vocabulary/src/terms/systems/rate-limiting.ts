import type { Term } from '../../types/term.ts';

export default {
  slug: 'rate-limiting',
  term: 'Rate limiting',
  category: 'Systems',
  definition:
    'A cap on how many requests one client can send in a given time. Requests over the cap are refused, so one heavy client cannot slow the service for everyone else.',
  prompt: {
    before: 'One client sends too many requests and the API gets slow for everyone. Fix it.',
    after:
      'Add rate limiting to the API: each client may send 10 requests per second. Over that limit, return 429 Too many requests with a Retry-After header. Count limits per client, so other users stay fast.',
  },
  effect:
    'The AI counts requests per client and refuses the extra ones with a 429. The heavy client is slowed down. Other clients are not.',
} satisfies Term;
