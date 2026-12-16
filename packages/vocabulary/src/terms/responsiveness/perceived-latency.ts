import type { Term } from '../../types/term.ts';

export default {
  slug: 'perceived-latency',
  term: 'Perceived latency',
  category: 'Responsiveness',
  definition:
    'How slow something feels to the user, not how slow it really is. You can lower it with instant feedback, progress, and placeholders, even when the real wait stays the same.',
  prompt: {
    before: 'The Generate report button feels slow. Make it faster.',
    after:
      'Reduce the perceived latency of Generate report. The real wait stays 1.5 s, so react to the press at once, show a progress state on the button, and show a skeleton of the report while it loads.',
  },
  effect:
    'The AI does not try to make the work faster. It adds feedback instead: a pressed state, progress, and a placeholder in the shape of the result. The wait is the same, but it feels shorter.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
