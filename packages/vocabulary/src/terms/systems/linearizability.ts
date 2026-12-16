import type { Term } from '../../types/term.ts';

export default {
  slug: 'linearizability',
  term: 'Linearizability',
  category: 'Systems',
  definition:
    'Every operation looks like it happened at a single moment between its start and its end. So once a write is confirmed, every later read sees it.',
  prompt: {
    before: 'Make the doc title save fast and show it to other users.',
    after:
      'The doc title needs linearizability: once a rename shows "Saved", any read that starts after that must return the new title. Do not read from a copy that can lag behind.',
  },
  effect:
    'The AI reads from the up-to-date copy, or waits until the copies agree, before it confirms a write. Users never see an old value after "Saved".',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
