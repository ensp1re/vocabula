import type { Term } from '../../types/term.ts';

export default {
  slug: 'focus-trap',
  term: 'Focus trap',
  category: 'Interface',
  definition:
    'While a dialog is open, the Tab key moves focus only between the things inside it. After the last one, focus goes back to the first. Focus is the highlight that shows which element the keyboard controls.',
  prompt: {
    before: 'Make the delete dialog work with the keyboard.',
    after:
      'Add a focus trap to the delete dialog. Move focus to Cancel when it opens. Tab and Shift Tab cycle only through the close, Cancel, and Delete buttons. Esc closes the dialog and gives focus back to the button that opened it.',
  },
  effect:
    'The AI adds code that keeps keyboard focus inside the dialog and returns it when the dialog closes. Keyboard users do not end up on the page behind.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
