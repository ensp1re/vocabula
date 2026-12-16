import type { Term } from '../../types/term.ts';

export default {
  slug: 'telegraphing',
  term: 'Telegraphing',
  category: 'Game feel',
  definition:
    'Show the player that an attack is coming before it lands, with a flash, a sound, or a marked danger area. The warning gives the player time to react.',
  prompt: {
    before: 'The enemy attack feels unfair. The player gets hit with no chance to dodge.',
    after:
      'Add telegraphing to the enemy attack: 400 ms before it hits, make the enemy flash and show a red danger zone on the ground in front of it. Damage the player only if they are still inside the zone when the time ends.',
  },
  effect:
    'The AI splits the attack into a warning phase and a hit phase, and draws the area at risk during the warning. The player can read the attack and dodge it, so a hit feels fair.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
