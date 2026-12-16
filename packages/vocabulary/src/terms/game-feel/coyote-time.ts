import type { Term } from '../../types/term.ts';

export default {
  slug: 'coyote-time',
  term: 'Coyote time',
  category: 'Game feel',
  definition:
    'A short extra time, about 100 ms, after a character runs off a ledge. A jump still works during it, as if the character were still on the ground.',
  prompt: {
    before: 'Make the platformer jump feel less annoying. I keep falling when I press jump at the edge.',
    after:
      'Add coyote time to the jump: for 100 ms after the player walks off a ledge, a jump press still works. Count the time from the moment the feet leave the ground, and end the window when the player jumps.',
  },
  effect:
    'The AI adds a small timer that starts when the character leaves the ground and lets the jump work until it ends. Late presses at the edge now count, so the game feels fair.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
