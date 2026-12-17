import type { Term } from '../../types/term.ts';

export default {
  slug: 'duration',
  term: 'Duration',
  category: 'Motion',
  definition:
    'How long an animation takes from start to end. Most interface motion takes 150 to 300 ms. Longer feels slow, and much shorter looks like a jump.',
  prompt: {
    before: 'Make the dropdown menu fade in when it opens.',
    after:
      'Make the dropdown menu fade in when it opens. Set the duration to 200 ms on open and 150 ms on close. Keep every small animation, like menus, tooltips and toasts, between 150 and 300 ms. Never go over 400 ms.',
  },
  effect:
    'The AI sets an exact, short time on each transition instead of a slow default. The menu is ready before the user feels a wait, and the eye can still follow it.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
