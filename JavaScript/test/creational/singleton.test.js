import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AppConfiguration } from '../../src/creational/singleton/app-configuration.js';

test('every caller gets the same instance', async () => {
  const expected = AppConfiguration.getInstance();
  const results = await Promise.all(Array.from({ length: 64 }, async () => AppConfiguration.getInstance()));
  for (const result of results) assert.equal(result, expected);
});

test('changes are visible through any reference', () => {
  AppConfiguration.getInstance().set('test.key', 'value');
  assert.equal(AppConfiguration.getInstance().get('test.key'), 'value');
});

test('direct construction is refused', () => {
  assert.throws(() => new AppConfiguration(), /getInstance/);
});
