import type { Term } from '../../types/term.ts';

export default {
  slug: 'optimistic-ui',
  term: 'Optimistic UI',
  category: 'Responsiveness',
  definition:
    'Update the screen at once, as if the action worked. Send the request in the background, and undo the change only if the request fails.',
  prompt: {
    before: 'The like button is slow. Make it feel faster.',
    after:
      'Make the like button an optimistic UI: fill the heart and add one to the count at once, send the request in the background, and roll back with a small "Couldn’t like, try again" message if it fails.',
  },
  effect:
    'The AI removes the spinner and changes the state before the server answers. It also adds the rollback path, so a failed request does not leave the screen wrong.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
