import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Forest, TreeTypeFactory } from '../../src/structural/flyweight/trees.js';

test('factory returns the same flyweight for the same intrinsic state', () => {
  const factory = new TreeTypeFactory();
  const first = factory.getTreeType('Neem', 'green', 'rough');
  const second = factory.getTreeType('Neem', 'green', 'rough');
  const other = factory.getTreeType('Neem', 'yellow', 'rough');
  assert.equal(first, second);
  assert.notEqual(first, other);
  assert.equal(factory.cachedTypeCount(), 2);
});

test('many trees share a few types', () => {
  const forest = new Forest();
  for (let i = 0; i < 1_000; i++) forest.plantTree(i, i, i % 2 === 0 ? 'Neem' : 'Gulmohar', 'green', 'rough');
  assert.equal(forest.treeCount(), 1_000);
  assert.equal(forest.treeTypeCount(), 2);
});

test('extrinsic state stays with each tree', () => {
  const forest = new Forest();
  const a = forest.plantTree(1, 2, 'Neem', 'green', 'rough');
  const b = forest.plantTree(30, 40, 'Neem', 'green', 'rough');
  assert.equal(a.type, b.type);
  assert.equal(a.draw(), 'Neem (green, rough) at (1, 2)');
  assert.equal(b.draw(), 'Neem (green, rough) at (30, 40)');
});
