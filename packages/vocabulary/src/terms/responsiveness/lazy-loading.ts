import type { Term } from '../../types/term.ts';

export default {
  slug: 'lazy-loading',
  term: 'Lazy loading',
  category: 'Responsiveness',
  definition:
    'Load something only when it is needed. A page with many images loads only the ones near the visible area, and loads the rest as the user scrolls.',
  prompt: {
    before: 'The page with 20 photos opens slowly. Speed it up.',
    after:
      'Add lazy loading to the 20 photos: load only the images in view and the next row below, and load more as the user scrolls. Reserve the size of each image so the page does not jump.',
  },
  effect:
    'The AI delays each image request until the image is near the screen. The first view loads faster, and images the user never reaches are never downloaded.',
} satisfies Term;
