import type { Term } from '../../types/term.ts';

export default {
  slug: 'hover-intent',
  term: 'Hover intent',
  category: 'Motion',
  definition:
    'Waiting a moment, and checking which way the cursor moves, before reacting to a hover. A cursor that crosses another item on the way to a submenu does not close that submenu.',
  prompt: {
    before: 'Add a menu with submenus that open on hover.',
    after:
      'Add a menu with submenus that open on hover, using hover intent: wait 100 ms before switching to another item, and keep the open submenu if the cursor is moving toward it.',
  },
  effect:
    'The AI adds a short delay and a direction check to the hover logic. A diagonal move to the submenu no longer switches to the wrong item.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
