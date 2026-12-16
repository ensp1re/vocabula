import type { Term } from '../../types/term.ts';

export default {
  slug: 'entity-interpolation',
  term: 'Entity interpolation',
  category: 'Responsiveness',
  definition:
    'Draw other players a little in the past, and move them smoothly between the last two updates from the server. Motion looks smooth even when updates come only a few times per second.',
  prompt: {
    before: 'Other players jump from place to place on my screen. Make them move smoothly.',
    after:
      'Use entity interpolation for the other players. The server sends positions 10 times per second. Keep the last two updates and draw each player moving between them, about 100 ms behind the newest one. Do not do this for the local player.',
  },
  effect:
    'The AI keeps a short buffer of server updates and draws other players between them, in the past. Motion looks smooth, at the cost of about 100 ms of delay.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
