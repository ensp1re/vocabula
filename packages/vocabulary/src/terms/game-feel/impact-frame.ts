import type { Term } from '../../types/term.ts';

export default {
  slug: 'impact-frame',
  term: 'Impact frame',
  category: 'Game feel',
  definition:
    'One or two frames at the exact moment of impact, drawn in strong contrast. Often they are inverted black and white with speed lines. The technique comes from anime.',
  prompt: {
    before: 'Make the punch hit look more powerful.',
    after:
      'Add an impact frame to the punch: at the moment of contact, show 2 frames of the scene inverted to black and white with radial speed lines from the hit point. Then go back to the normal scene.',
  },
  effect:
    'The AI adds a very short full-screen flash at contact, in a style different from the normal scene. The hit looks stronger, and the animation does not get longer.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2128224903812006072' },
} satisfies Term;
