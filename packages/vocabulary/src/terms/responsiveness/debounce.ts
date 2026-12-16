import type { Term } from '../../types/term.ts';

export default {
  slug: 'debounce',
  term: 'Debounce',
  category: 'Responsiveness',
  definition:
    'Wait until the user stops for a short time, then act once. A search box with debounce sends one request after the typing pauses, not one request for every key.',
  prompt: {
    before: 'The search box sends too many requests while I type. Fix it.',
    after:
      'Add debounce to the search box: send one request 300 ms after the user stops typing, and restart the wait on every new key. Show results for the last text only, and ignore older answers.',
  },
  effect:
    'The AI adds a short timer that restarts on each key press, and sends one request when the timer ends. It also ignores old answers, so a slow reply cannot replace a newer one.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
