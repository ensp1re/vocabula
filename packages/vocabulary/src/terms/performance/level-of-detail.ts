import type { Term } from '../../types/term.ts';

export default {
  slug: 'level-of-detail',
  term: 'Level of detail',
  category: 'Performance',
  definition:
    'Use a simpler version of a model when it is far from the camera, where small details cannot be seen. The scene looks the same, but the computer has less to draw.',
  prompt: {
    before: 'The forest scene is slow. Make it run faster.',
    after:
      'Add level of detail to the forest: trees under 20 m use the full 5,000-triangle model, trees from 20 to 60 m use a 1,000-triangle model, and trees past 60 m use a 200-triangle model. Fade between models so no one sees a switch.',
  },
  effect:
    'The AI makes several versions of each model and picks one by distance. It also hides the switch, so the view does not change.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
