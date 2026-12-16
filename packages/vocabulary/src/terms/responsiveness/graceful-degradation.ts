import type { Term } from '../../types/term.ts';

export default {
  slug: 'graceful-degradation',
  term: 'Graceful degradation',
  category: 'Responsiveness',
  definition:
    'When one part fails, the rest keeps working with fewer features, instead of the whole thing breaking.',
  prompt: {
    before: 'Show an error if the stock price request fails.',
    after:
      'Use graceful degradation on the dashboard: if the price request fails, keep the last known price with an "Offline, updated 5 min ago" note, and keep the other widgets working.',
  },
  effect:
    'The AI handles the failure inside the one widget that needs the data. The user still sees useful content, and the page does not turn into one big error.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
