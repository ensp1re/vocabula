import { test } from 'node:test';
import assert from 'node:assert/strict';
import { terms } from '@word-for-it/vocabulary';
import { matchTerms } from './match-terms.ts';

test('empty query returns every word', () => {
  assert.equal(matchTerms(terms, '  ').length, terms.length);
});

test('a word that starts with the query comes first', () => {
  assert.equal(matchTerms(terms, 'optim')[0].term.slug, 'optimistic-ui');
});

test('matches inside the meaning, not only the name', () => {
  assert.ok(matchTerms(terms, 'ledge').some((m) => m.term.slug === 'coyote-time'));
});

test('returns the highlight range in the name', () => {
  assert.deepEqual(matchTerms(terms, 'time').find((m) => m.term.slug === 'coyote-time')?.range, [7, 11]);
});

test('no match returns nothing', () => {
  assert.deepEqual(matchTerms(terms, 'zzzz'), []);
});
