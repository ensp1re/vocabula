import type { Term } from '../../types/term.ts';

export default {
  slug: 'time-slicing',
  term: 'Time slicing',
  category: 'Performance',
  definition:
    'Split a long job into small pieces. Run one piece, give control back to the screen, then run the next. The page keeps moving and answering while the job runs.',
  prompt: {
    before: 'The page freezes while it processes the data. Fix it.',
    after:
      'Use time slicing for the 400 ms data job: work in slices of 5 ms, give control back to the browser between slices, and show a progress bar. The loading spinner must keep turning the whole time.',
  },
  effect:
    'The AI cuts the job into short slices and pauses between them. The page stays alive and it can show progress.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
