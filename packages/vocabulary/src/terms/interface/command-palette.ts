import type { Term } from '../../types/term.ts';

export default {
  slug: 'command-palette',
  term: 'Command palette',
  category: 'Interface',
  definition:
    'A search box that opens with a key shortcut, like Cmd K. You type a few letters, it lists the matching actions, and you press Enter to run one.',
  prompt: {
    before: 'People can’t find the export option. Make it easier to find.',
    after:
      'Add a command palette that opens with Cmd K (Ctrl K on Windows). List every action and filter the list as the user types, so "exp" shows "Export as PDF" first. Enter runs the top result. Esc closes it.',
  },
  effect:
    'The AI builds one searchable list of all actions with keyboard control. It does not add more buttons or menu items.',
  source: { label: '@chris_bgp on X', url: 'https://x.com/chris_bgp/status/2129467125962027048' },
} satisfies Term;
