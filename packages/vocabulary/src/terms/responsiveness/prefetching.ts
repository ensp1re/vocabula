import type { Term } from '../../types/term.ts';

export default {
  slug: 'prefetching',
  term: 'Prefetching',
  category: 'Responsiveness',
  definition:
    'Load data before the user asks for it, when it is likely to be needed soon. For example, start loading a page when the mouse pointer is over its link.',
  prompt: {
    before: 'Opening the report page feels slow after the click. Speed it up.',
    after:
      'Use prefetching for the report link: start loading its data when the pointer hovers over the link, keep the result in a cache for 60 seconds, and open the page at once on click.',
  },
  effect:
    'The AI starts the request on hover or focus and stores the answer. On click, the page reads from the cache, so no loading bar shows.',
  source: { label: '@ziwenxu_ on X', url: 'https://x.com/ziwenxu_/status/2129076297951322265' },
} satisfies Term;
