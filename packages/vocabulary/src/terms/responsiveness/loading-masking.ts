import type { Term } from '../../types/term.ts';

export default {
  slug: 'loading-masking',
  term: 'Loading masking',
  category: 'Responsiveness',
  definition:
    'Hide a loading wait inside the experience, so the user never sees a loading screen. A game can show a long corridor or an elevator ride while the next area loads in the background.',
  prompt: {
    before: 'The game shows a black loading screen when the player goes to the next area. Remove it.',
    after:
      'Use loading masking when the player leaves the area: let them walk through a narrow corridor for about 3 seconds while the next area loads in the background. No loading screen. Open the far door only when loading is done.',
  },
  effect:
    'The AI starts the load in the background and builds a slow, narrow passage to cover the wait. The player keeps moving, and the next area opens as soon as it is ready.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
