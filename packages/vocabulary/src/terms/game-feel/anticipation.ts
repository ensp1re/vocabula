import type { Term } from '../../types/term.ts';

export default {
  slug: 'anticipation',
  term: 'Anticipation',
  category: 'Game feel',
  definition:
    'A small move in the opposite direction before the main action, like a crouch before a jump. It tells the player what will happen next.',
  prompt: {
    before: 'Make the character jump feel less sudden.',
    after:
      'Add anticipation to the jump: when the player presses jump, the character crouches for 120 ms, with a shorter and wider body, and then jumps. Keep the wind-up under 150 ms so the controls stay fast.',
  },
  effect:
    'The AI adds a short wind-up state before the jump starts. The motion has a clear cue, and the jump feels like it has force behind it.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
