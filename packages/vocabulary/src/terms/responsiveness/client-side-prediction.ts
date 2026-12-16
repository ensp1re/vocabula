import type { Term } from '../../types/term.ts';

export default {
  slug: 'client-side-prediction',
  term: 'Client-side prediction',
  category: 'Responsiveness',
  definition:
    'The game moves your character at once when you press a key, without waiting for the server. When the server answers, the game fixes the position if it was wrong.',
  prompt: {
    before: 'Players with a slow connection say the controls feel late. Make them feel instant.',
    after:
      'Add client-side prediction: when the player presses right, move the character on their screen at once. Keep a list of inputs the server has not confirmed. When the server answers, correct the position and replay those inputs. Test with 150 ms ping.',
  },
  effect:
    'The AI runs the movement code on the player’s machine too, and keeps the inputs the server has not confirmed. If the server disagrees, it corrects the position and replays them.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
