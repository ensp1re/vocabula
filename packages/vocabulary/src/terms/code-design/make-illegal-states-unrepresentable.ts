import type { Term } from '../../types/term.ts';

export default {
  slug: 'make-illegal-states-unrepresentable',
  term: 'Make illegal states unrepresentable',
  category: 'Code design',
  definition:
    'Shape the data so that a wrong combination cannot be stored at all. For example, use one status (uploading, failed, or done) instead of three yes or no flags that can all be on at once.',
  prompt: {
    before: 'Sometimes the upload card shows a spinner and an error at the same time. Fix it.',
    after:
      'Make illegal states unrepresentable in the upload card: replace isLoading, error, and file with one status that is idle, uploading, failed (with a message), or done (with a file). The card shows one view per status.',
  },
  effect:
    'The AI changes the data type instead of adding one more if check. The bad combination cannot be created anymore, so the bug cannot come back from another place in the code.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
