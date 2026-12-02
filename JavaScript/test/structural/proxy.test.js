import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { LazyImageProxy } from '../../src/structural/proxy/images.js';

test('creating the proxy does not load the image', () => {
  assert.equal(capture(() => new LazyImageProxy('photo.png')), '');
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
  assert.equal(output.split('Loading photo.png').length - 1, 1);
  assert.equal(output.split('Displaying photo.png').length - 1, 2);
});
