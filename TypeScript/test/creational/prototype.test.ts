import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Circle, Rectangle } from '../../src/creational/prototype/shapes.ts';
import { ShapeRegistry } from '../../src/creational/prototype/shape-registry.ts';

test('copy keeps the concrete type and state', () => {
  const original = new Rectangle('blue', 4, 5);
  original.moveTo(1, 2);
  original.tags.push('header');
  const copy = original.copy();
  assert.ok(copy instanceof Rectangle);
  assert.notEqual(copy, original);
  assert.equal(copy.area(), 20);
  assert.equal(copy.color, 'blue');
  assert.equal(copy.x, 1);
  assert.equal(copy.y, 2);
  assert.deepEqual(copy.tags, ['header']);
});

test('copies are deep so changes do not leak back', () => {
  const original = new Circle('red', 1);
  original.tags.push('logo');
  const copy = original.copy();
  copy.color = 'green';
  copy.moveTo(9, 9);
  copy.tags.push('footer');
  assert.equal(original.color, 'red');
  assert.equal(original.x, 0);
  assert.deepEqual(original.tags, ['logo']);
});

test('registry hands out fresh copies', () => {
  const registry = new ShapeRegistry();
  registry.register('dot', new Circle('black', 0.5));
  const a = registry.create('dot');
  const b = registry.create('dot');
  assert.notEqual(a, b);
  assert.ok(a instanceof Circle);
});

test('unknown prototype is rejected', () => {
  assert.throws(() => new ShapeRegistry().create('hexagon'), /No prototype registered as 'hexagon'/);
});

test('toString reports the concrete class name', () => {
  assert.equal(String(new Rectangle('blue', 2, 3)), 'blue Rectangle at (0, 0), area 6.00, tags []');
});
