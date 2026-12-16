import type { Term } from '../../types/term.ts';

export default {
  slug: 'undo-over-confirm',
  term: 'Undo over confirm',
  category: 'Interface',
  definition:
    'Do the action at once and offer Undo for a few seconds, instead of asking "Are you sure?" first. People click through confirm dialogs without reading, but they notice a mistake right after.',
  prompt: {
    before: 'Make sure people don’t delete emails by mistake.',
    after:
      'Use undo over confirm when a user deletes an email. Delete it at once, with no dialog. Show the toast "Deleted. Undo" for 5 seconds. Undo puts the email back in the same place.',
  },
  effect:
    'The AI removes the dialog and makes the delete reversible for a short time. The user needs one click, not two, and can still fix a mistake.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
