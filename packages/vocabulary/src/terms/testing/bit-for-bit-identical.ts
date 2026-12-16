import type { Term } from '../../types/term.ts';

export default {
  slug: 'bit-for-bit-identical',
  term: 'Bit-for-bit identical',
  category: 'Testing',
  definition:
    'Two outputs match in every single byte, not only in how they look. You check it by comparing a hash of each file. A hash is a short code that changes when any byte changes.',
  prompt: {
    before: 'I rewrote the image exporter in Rust. Check that it works the same.',
    after:
      'I rewrote the image exporter in Rust. The output must be bit-for-bit identical to the old one. Run both on 200 test images, compare the SHA-256 hash of each pair, and fail on the first difference.',
  },
  effect:
    'The AI compares file hashes, and does not compare by eye or with a loose limit. One changed pixel now fails the check.',
  source: { label: '@superlinear_fm on X', url: 'https://x.com/superlinear_fm/status/2130722441203012027' },
} satisfies Term;
