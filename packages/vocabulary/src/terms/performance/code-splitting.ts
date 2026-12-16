import type { Term } from '../../types/term.ts';

export default {
  slug: 'code-splitting',
  term: 'Code splitting',
  category: 'Performance',
  definition:
    'Break the app code into several files and load each one only when it is needed. The first file is small, so the app shows sooner.',
  prompt: {
    before: 'The app takes too long to load the first time. Make it faster.',
    after:
      'Apply code splitting: keep the first file under 300 KB so the app shows quickly, and put the editor in its own file that loads only when someone opens it. Show a short loading state while it loads.',
  },
  effect:
    'The AI moves parts that are not needed at start into their own files and loads them on demand. The first load gets smaller.',
} satisfies Term;
