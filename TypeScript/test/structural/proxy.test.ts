import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { LazyImageProxy } from '../../src/structural/proxy/images.ts';

const occurrences = (text: string, needle: string) => text.split(needle).length - 1;

test('creating the proxy does not load the image', () => {
  assert.equal(
    capture(() => new LazyImageProxy('photo.png')),
    '',
  );
});

test('metadata is available without loading', () => {
  const proxy = new LazyImageProxy('photo.png');
  assert.equal(proxy.fileName, 'photo.png');
  assert.equal(proxy.loaded, false);
});

test('loads on first display and reuses the real image', () => {
  const proxy = new LazyImageProxy('photo.png');
  const output = capture(() => {
    proxy.display();
    proxy.display();
  });
  assert.equal(proxy.loaded, true);
  assert.equal(occurrences(output, 'Loading photo.png'), 1, output);
  assert.equal(occurrences(output, 'Displaying photo.png'), 2, output);
});
