import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from './capture.js';
import { DEMOS, main } from '../src/app.js';

test('registers a demo for each of the 23 patterns (observer has two)', () => {
  assert.equal(DEMOS.size, 24);
});

test('every demo runs without throwing', (t) => {
  t.mock.method(console, 'error', () => {});
  const output = capture(() => main([]));
  for (const name of DEMOS.keys()) assert.match(output, new RegExp(`===== ${name} =====`));
});

test('runs only the demos asked for', () => {
  const output = capture(() => main(['memento']));
  assert.match(output, /===== memento =====/);
  assert.doesNotMatch(output, /===== builder =====/);
});

test('reports an unknown pattern', () => {
  assert.match(capture(() => main(['nope'])), /Unknown pattern 'nope'\. Available: abstract-factory, builder/);
});
