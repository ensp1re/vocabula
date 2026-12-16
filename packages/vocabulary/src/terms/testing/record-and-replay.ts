import type { Term } from '../../types/term.ts';

export default {
  slug: 'record-and-replay',
  term: 'Record and replay',
  category: 'Testing',
  definition:
    'Save what a real session did: every click and every answer from the network. Later, play the saved session back to get the same behavior, so a bug can be seen again.',
  prompt: {
    before: 'A user says the cart broke. Find out why.',
    after:
      'A user says the cart broke. Add record and replay: save the session with every click and every network answer, then replay it in a test so the exact steps and the 500 error show up again. Remove the name and card data from the saved file.',
  },
  effect:
    'The AI saves the real clicks and server answers in a file and builds a player for it, instead of guessing the steps. The bug can then be replayed in a test as often as needed.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
