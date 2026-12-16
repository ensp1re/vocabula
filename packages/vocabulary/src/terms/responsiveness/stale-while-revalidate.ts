import type { Term } from '../../types/term.ts';

export default {
  slug: 'stale-while-revalidate',
  term: 'Stale-while-revalidate',
  category: 'Responsiveness',
  definition:
    'Show the saved (stale) data at once, then fetch fresh data in the background and replace it when it arrives. The user sees content right away, not a spinner.',
  prompt: {
    before: 'The inbox shows a spinner every time I open it. Make it quicker.',
    after:
      'Use stale-while-revalidate for the inbox: show the saved list at once, fetch the new list in the background, and show a small "Updating" hint. When new messages arrive, slide them in at the top.',
  },
  effect:
    'The AI keeps a cache and shows it first. Then it requests new data and updates the list in place, with no spinner on repeat visits.',
} satisfies Term;
