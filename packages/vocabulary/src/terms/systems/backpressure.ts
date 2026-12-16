import type { Term } from '../../types/term.ts';

export default {
  slug: 'backpressure',
  term: 'Backpressure',
  category: 'Systems',
  definition:
    'A way for a slow consumer to tell a fast producer to slow down. Work does not pile up without limit, because the producer waits when the consumer is busy.',
  prompt: {
    before: 'The app runs out of memory when it reads a big file faster than it can save the rows. Fix it.',
    after:
      'Add backpressure between the file reader and the database writer: keep at most 100 rows in the queue. When it is full, the reader pauses until the writer takes rows, so memory stays flat.',
  },
  effect:
    'The AI puts a size limit on the queue and makes the producer wait when it is full. Memory stays flat instead of growing until the app crashes.',
} satisfies Term;
