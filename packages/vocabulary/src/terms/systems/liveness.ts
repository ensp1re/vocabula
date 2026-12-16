import type { Term } from '../../types/term.ts';

export default {
  slug: 'liveness',
  term: 'Liveness',
  category: 'Systems',
  definition:
    'The guarantee that the system keeps making progress and never stays stuck forever. One slow or broken step must not block the work behind it.',
  prompt: {
    before: 'Build a queue that syncs my files one by one.',
    after:
      'Build a file sync queue with liveness: every item must finish or fail in bounded time. Add a timeout per item, retry it, and mark it failed with a Retry button if it still does not work, so one hung item never blocks the rest.',
  },
  effect:
    'The AI adds timeouts, retries and a failed state. One stuck item no longer freezes the whole queue behind a spinner that never ends.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
