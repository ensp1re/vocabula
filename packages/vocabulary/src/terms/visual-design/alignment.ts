import type { Term } from '../../types/term.ts';

export default {
  slug: 'alignment',
  term: 'Alignment',
  category: 'Visual design',
  definition:
    'Items start on the same edge or sit on one shared line. The eye can follow that line, so the items are quick to scan and look like one group.',
  prompt: {
    before: 'Clean up the event card.',
    after:
      'Fix the alignment of the event card: start the title, date, place, and Join button on one shared left edge, 14 px from the card border. Do not center the title, and do not indent single lines.',
  },
  effect:
    'The AI puts every item on the same left edge instead of placing each one by itself. It removes stray centering and indents, so the eye can run straight down one line.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
