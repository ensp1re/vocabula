import type { Term } from '../../types/term.ts';

export default {
  slug: 'vacuously-true',
  term: 'Vacuously true',
  category: 'Systems',
  definition:
    'A statement about "all items" is true when there are no items at all. In code, `[].every(done)` returns true, so an empty list can pass a check it should not.',
  prompt: {
    before: 'Show a message when all tasks are done.',
    after:
      'Show "All tasks done" only when there is at least one task and every task is done. An empty list is a separate case: show "No tasks yet" and an "Add a task" button. Remember that `[].every(...)` is vacuously true.',
  },
  effect:
    'The AI adds a separate check for the empty case before the "all" check. The user no longer sees a success message when nothing was done.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
