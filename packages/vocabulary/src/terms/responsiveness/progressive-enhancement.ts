import type { Term } from '../../types/term.ts';

export default {
  slug: 'progressive-enhancement',
  term: 'Progressive enhancement',
  category: 'Responsiveness',
  definition:
    'Build the basic version first with plain HTML, so it works without JavaScript (the code that runs in the browser). Then add scripts that make it better for browsers that can run them.',
  prompt: {
    before: 'Build a comment form for the post page.',
    after:
      'Build the comment form with progressive enhancement: a plain HTML form that posts to the server and works with no JavaScript. Then add JavaScript only for extras: a live preview, and sending without a page reload.',
  },
  effect:
    'The AI makes a real form with an action and a submit button first. The script is an add-on, so the form still posts if the script fails to load.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
