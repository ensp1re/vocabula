import type { Term } from '../../types/term.ts';

export default {
  slug: 'determinism',
  term: 'Determinism',
  category: 'Systems',
  definition:
    'The same inputs always give the same result, on every machine. In a multiplayer game, this keeps all screens in the same state, because each machine runs the same steps.',
  prompt: {
    before: 'Make the game give the same result on both players’ computers.',
    after:
      'Build the game with determinism: use one seeded random number generator (it starts from the same fixed number) on both machines, update the entities in a fixed order, and send only player inputs. After 1,000 ticks, both machines must have the same state. If not, report that the games drifted apart.',
  },
  effect:
    'The AI replaces unseeded random calls with a seeded generator and fixes the update order. It removes anything that depends on the clock, and often adds a check that compares both states.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
