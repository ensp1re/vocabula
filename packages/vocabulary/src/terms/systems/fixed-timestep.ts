import type { Term } from '../../types/term.ts';

export default {
  slug: 'fixed-timestep',
  term: 'Fixed timestep',
  category: 'Systems',
  definition:
    'Run the physics in equal steps of time, such as 1/60 of a second, however fast the screen draws. The game then plays the same on slow and fast machines.',
  prompt: {
    before: 'The jump is higher on some computers. Make it the same on every computer.',
    after:
      'Use a fixed timestep of 1/60 s for the physics. Add each frame’s time to an accumulator, and run as many 1/60 s steps as fit. Then draw. A jump must reach the same height at 30 fps and at 144 fps.',
  },
  effect:
    'The AI splits the physics update from the drawing. Physics runs in equal steps from an accumulator, so the result no longer depends on the frame rate.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
