import type { Term } from '../../types/term.ts';

export default {
  slug: 'apex-hang',
  term: 'Apex hang',
  category: 'Game feel',
  definition:
    'Lower gravity for a short time at the top (the apex) of a jump. The character moves slowly there, so it seems to hang in the air for a moment.',
  prompt: {
    before: 'The jump feels bad. It turns around too fast at the top.',
    after:
      'Add apex hang to the jump: near the top, where the vertical speed is close to zero, use 40% of normal gravity. Keep the jump height and the sideways speed the same. Draw a dot every 60 ms to check the arc.',
  },
  effect:
    'The AI adds a gravity multiplier that depends on the vertical speed, only near the top. The character stays there longer, so the player has more time to steer and land.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
