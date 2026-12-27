import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeRegex } from './escapeRegex.js';

test('plain text is unchanged', () => {
  assert.equal(escapeRegex('alice smith'), 'alice smith');
});

test('metacharacters match literally', () => {
  const pattern = new RegExp(escapeRegex('a.*b'), 'i');
  assert.equal(pattern.test('a.*b'), true);
  assert.equal(pattern.test('axxxb'), false);
});

test('a wildcard search does not match everything', () => {
  assert.equal(new RegExp(escapeRegex('.*')).test('admin@example.com'), false);
});

test('unbalanced brackets do not throw', () => {
  assert.doesNotThrow(() => new RegExp(escapeRegex('(a+)+$[')));
});
