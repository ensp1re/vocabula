import type { Term } from '../../types/term.ts';

export default {
  slug: 'affordance',
  term: "Affordance",
  category: 'Interface',
  definition:
    "A visual clue that shows how a thing can be used. A button that looks raised says \"press me\". Text that looks plain does not say that.",
  prompt: {
    before: "Make a card with a few actions.",
    after:
      "Build the card with clear affordance: actions look like buttons with a border or fill, and links are underlined. Plain text must never be clickable.",
  },
  effect:
    "The AI gives clickable things a clear look and keeps plain text plain. People see what they can click without hunting.",
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
