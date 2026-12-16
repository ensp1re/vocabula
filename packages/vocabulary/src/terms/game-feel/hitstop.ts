import type { Term } from '../../types/term.ts';

export default {
  slug: 'hitstop',
  term: 'Hitstop',
  category: 'Game feel',
  definition:
    'A brief freeze of the attacker and the target at the moment of a hit, usually 60 to 120 ms. The pause makes the hit feel heavy.',
  prompt: {
    before: 'Make the sword hit feel stronger.',
    after:
      'Add hitstop to the sword hit: when it connects, freeze the attacker and the enemy for 90 ms. During the freeze, flash the enemy white and shake it by 2 to 3 pixels. Then continue the animation.',
  },
  effect:
    'The AI pauses both characters for a few frames at contact, then continues. The sword no longer seems to pass through the target, so the hit looks heavy.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
