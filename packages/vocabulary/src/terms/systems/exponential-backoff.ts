import type { Term } from '../../types/term.ts';

export default {
  slug: 'exponential-backoff',
  term: 'Exponential backoff',
  category: 'Systems',
  definition:
    'After each failed try, wait twice as long before the next one: 1 second, 2, 4, 8. Adding a small random delay (jitter) stops many clients from retrying at the same moment.',
  prompt: {
    before: 'The server went down and our clients keep retrying. Make the retry better.',
    after:
      'Retry failed requests with exponential backoff: wait 1, 2, 4, then 8 seconds between tries. Add up to 30% random jitter to each wait, and stop after 5 tries. Do not retry every 100 ms.',
  },
  effect:
    'The AI makes the wait grow after each failure and adds a random part to it. Clients spread out, so the server gets room to recover.',
} satisfies Term;
