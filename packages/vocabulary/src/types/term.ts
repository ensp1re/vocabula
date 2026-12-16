import type { Category } from '../categories/categories.ts';

export interface Term {
  /** kebab-case, same as the file name in src/terms/ */
  slug: string;
  term: string;
  category: Category;
  /** One or two plain sentences. No jargon that needs its own entry. */
  definition: string;
  prompt: {
    /** What people type when they do not know the word. */
    before: string;
    /** The same request, with the word. */
    after: string;
  };
  /** What the word changes in the result, in one or two sentences. */
  effect: string;
  /** Where the word was suggested, if it came from a public post. */
  source?: { label: string; url: string };
}
