import type { Term } from '../../types/term.ts';

export default {
  slug: 'touch-target',
  term: 'Touch target',
  category: 'Interface',
  definition:
    'The area of a touch screen that reacts to a tap. A small icon can have a bigger touch target around it, so a finger does not miss. A common size is at least 44 by 44 px.',
  prompt: {
    before: 'The close button on the phone is hard to tap. Fix it.',
    after:
      'Give the close icon a 44 px touch target. Keep the icon at 20 px, but make the tappable area 44 by 44 px around it. Keep at least 8 px between it and other buttons.',
  },
  effect:
    'The AI adds padding or an invisible hit area around the icon, and does not make the icon bigger. The screen looks the same, but taps land more often.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
