import type { Term } from '../../types/term.ts';

export default {
  slug: 'semantic-versioning',
  term: 'Semantic versioning',
  category: 'Shipping',
  definition:
    'A version number in three parts, major.minor.patch, like 2.3.1. A patch fixes bugs, a minor adds features and breaks nothing, and only a major may break code that uses the library.',
  prompt: {
    before: 'Release a new version of our library. It removes the parseDate function.',
    after:
      'Release the library with semantic versioning. This change removes parseDate(), so it is a breaking change: bump 2.3.1 to 3.0.0, not 2.4.0, and add a changelog note that tells apps what to change.',
  },
  effect:
    'The AI picks the version number from the kind of change. A breaking change gets a new major number, so apps that allow only 2.x do not update by accident.',
} satisfies Term;
