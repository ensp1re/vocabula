import type { Term } from '../../types/term.ts';

export default {
  slug: 'optical-center',
  term: 'Optical center',
  category: 'Visual design',
  definition:
    'The point a little above the true middle of a box, where content looks centered to the eye. Content placed at the exact middle looks like it sits too low.',
  prompt: {
    before: 'Center the title on the first slide.',
    after:
      'Put the title on the optical center of the first slide, not the exact middle. Move it up by about 5% of the slide height, so the space below it is a little bigger than the space above. On a 1080 px tall slide, that is about 54 px.',
  },
  effect:
    'The AI places the content a little above the true middle instead of splitting the space evenly. The gap below ends up bigger than the gap above, so the content looks centered.',
  source: { label: 'Jason Liu at AI Engineer', url: 'https://www.youtube.com/watch?v=bFcob2p6u3A' },
} satisfies Term;
