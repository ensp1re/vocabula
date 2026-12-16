import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markTerm } from './mark-term.ts';

test('marks the word in any letter case', () => {
  assert.deepEqual(markTerm('Make it Optimistic UI now', 'optimistic ui'), [
    { text: 'Make it ', marked: false },
    { text: 'Optimistic UI', marked: true },
    { text: ' now', marked: false },
  ]);
});

test('text without the word stays one part', () => {
  assert.deepEqual(markTerm('plain text', 'hitstop'), [{ text: 'plain text', marked: false }]);
});
