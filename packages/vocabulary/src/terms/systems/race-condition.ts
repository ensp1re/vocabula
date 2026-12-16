import type { Term } from '../../types/term.ts';

export default {
  slug: 'race-condition',
  term: 'Race condition',
  category: 'Systems',
  definition:
    'A bug where the result depends on which of two actions runs first. Both actions read the same old value, so one change is lost or repeated.',
  prompt: {
    before: 'Two people bought the last item at the same time. Fix the stock check.',
    after:
      'Fix the race condition in checkout. Today two buyers can both read stock 1 and both buy, so stock ends at -1. Make the check and the decrease one step that cannot be split, so the second buyer sees "Sold out".',
  },
  effect:
    'The AI joins the read and the write into one step, for example one conditional update or a lock. The second buyer is stopped before stock can go below 0.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
