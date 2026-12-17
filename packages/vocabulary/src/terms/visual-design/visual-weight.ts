import type { Term } from '../../types/term.ts';

export default {
  slug: 'visual-weight',
  term: 'Visual weight',
  category: 'Visual design',
  definition:
    'How strongly one element pulls the eye. Big, dark, bright, high-contrast, or busy elements weigh more, and the eye goes to the heaviest one first.',
  prompt: {
    before: 'The blog card looks lopsided. Make it look better.',
    after:
      'Balance the visual weight of the blog card. The dark photo on the left pulls the eye much harder than the pale text on the right. Make the photo a light 30% tint, set the title in 16 px bold, and give the Read button a solid fill, so both halves pull about the same.',
  },
  effect:
    'The AI judges how heavy each part looks from its size, color, and contrast. It takes weight from the side that pulls too hard and gives it to the weak side, instead of only moving things around.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
