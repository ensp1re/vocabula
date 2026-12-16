import type { Term } from '../../types/term.ts';

export default {
  slug: 'reduced-motion',
  term: 'Reduced motion',
  category: 'Motion',
  definition:
    'A setting in the device for people who feel sick or distracted by movement on screen. An app should read it and use less motion, such as a fade instead of a zoom or a slide.',
  prompt: {
    before: 'Make the panel animate in when it opens.',
    after:
      'Make the panel zoom and slide in when it opens, but respect reduced motion: when the setting is on, use only a 150 ms fade, with no zoom and no slide.',
  },
  effect:
    'The AI reads the prefers-reduced-motion setting and adds a quiet version of the animation. The panel still shows the change, but it does not move.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
