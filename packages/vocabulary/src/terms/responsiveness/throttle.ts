import type { Term } from '../../types/term.ts';

export default {
  slug: 'throttle',
  term: 'Throttle',
  category: 'Responsiveness',
  definition:
    'Let an action run at most once in a set time, even when events come much faster. A slider can fire about 60 events per second, and a throttle passes only some of them.',
  prompt: {
    before: 'Saving while the user drags the slider overloads the server. Fix it.',
    after:
      'Throttle the slider save: while the user drags, send at most one request every 200 ms. When the user lets go, always send the final value.',
  },
  effect:
    'The AI puts a rate limit on the save call, so at most five requests per second leave while dragging. It also sends the last value at the end, so the saved value is not old.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
