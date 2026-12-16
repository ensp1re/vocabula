import type { Term } from '../../types/term.ts';

export default {
  slug: 'input-buffering',
  term: 'Input buffering',
  category: 'Game feel',
  definition:
    'Keep a button press for a short time, about 100 to 150 ms, when the action is not allowed yet. If the action becomes allowed during that time, it runs at once.',
  prompt: {
    before: 'The jump feels slow. Sometimes I press jump just before landing and nothing happens.',
    after:
      'Add input buffering to the jump: if the player presses jump up to 120 ms before landing, keep the press. When the character touches the ground, jump at once. Clear the saved press after 120 ms or after a jump.',
  },
  effect:
    'The AI saves the time of each jump press and checks it when the character lands. Early presses now count, so the controls feel fast and fair.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
