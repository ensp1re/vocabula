import type { Term } from '../../types/term.ts';

export default {
  slug: 'kerning',
  term: 'Kerning',
  category: 'Visual design',
  definition:
    'A change to the space between one pair of letters. Some pairs, like A and V or T and o, leave a hole between them, so the font or the designer moves them closer. The goal is a word where all the gaps look even.',
  prompt: {
    before: 'The letters in the WATER logo look uneven. Fix the spacing.',
    after:
      'Fix the kerning in the WATER logo. The pairs W-A and A-T leave big gaps, so move W-A 0.08em closer and A-T 0.11em closer. Do not change the space between the other letters.',
  },
  effect:
    'The AI changes the space only between the named letter pairs, often by giving single letters of a logo a small negative margin. It keeps the font\'s own kerning on and does not space out the whole word.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
