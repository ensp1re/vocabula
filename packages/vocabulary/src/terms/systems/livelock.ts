import type { Term } from '../../types/term.ts';

export default {
  slug: 'livelock',
  term: 'Livelock',
  category: 'Systems',
  definition:
    'Two or more tasks keep reacting to each other and keep moving, but none makes progress. It is like two people who step aside the same way again and again in a narrow corridor.',
  prompt: {
    before: 'Two workers keep retrying when they conflict, and nothing gets done. Fix it.',
    after:
      'Fix the livelock between the two workers: when they conflict, each one waits a random time between 10 and 200 ms (jitter) before it tries again. After 5 tries, stop and show an error.',
  },
  effect:
    'The AI adds a random delay (jitter) and a retry limit, so the retries stop moving in step. The workers get past the conflict, and a real failure ends with an error.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
