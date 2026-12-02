import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from './capture.ts';
import { DEMOS, main } from '../src/app.ts';

test('registers a demo for every pattern', () => {
  assert.equal(DEMOS.size, 24);
});

test('runs only the demos it is asked for', () => {
  const output = capture(() => main(['strategy']));
  assert.equal(output, '\n===== strategy =====\n4 + 5 = 9\n10 - 4 - 2 = 4\n6 * 5 * 4 * 3 * 2 = 720');
});

test('reports unknown demo names', () => {
  assert.match(
    capture(() => main(['nope'])),
    /^Unknown pattern 'nope'\. Available: abstract-factory, builder, /,
  );
});

test('every demo runs without throwing', (t) => {
  t.mock.method(console, 'error', () => {});
  assert.doesNotThrow(() => capture(() => main([])));
});
