import type { Term } from '../../types/term.ts';

export default {
  slug: 'reproducible-build',
  term: 'Reproducible build',
  category: 'Shipping',
  definition:
    'A build that gives the exact same output every time you build the same source code. Anyone can build it again and check that the hash (a short fingerprint of a file) matches.',
  prompt: {
    before: 'Set up the build so we know what we shipped.',
    after:
      'Make the build a reproducible build: lock every package to an exact version, remove time stamps from the output, and build in a fixed container. The same commit must give the same SHA-256 hash on any machine, and CI should fail if two builds differ.',
  },
  effect:
    'The AI pins package versions, removes time stamps and other values that change, and adds a check that builds twice and compares the hashes. Anyone can then prove which code was shipped.',
  source: { label: '@poteto on X', url: 'https://x.com/poteto/status/2130046873268334977' },
} satisfies Term;
