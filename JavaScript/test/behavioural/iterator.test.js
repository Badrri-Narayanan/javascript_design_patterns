import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { LinkedList } from '../../src/behavioural/iterator/linked-list.js';

const listOf = (...items) => {
  const list = new LinkedList();
  for (const item of items) list.add(item);
  return list;
};

const toArray = (list) => {
  const items = [];
  const it = list.getIterator();
  while (it.hasNext()) items.push(it.next());
  return items;
};

test('iterates in insertion order', () => {
  assert.deepEqual(toArray(listOf('a', 'b', 'c')), ['a', 'b', 'c']);
});

test('pop removes and returns the last element', () => {
  const list = listOf('a', 'b', 'c');
  assert.equal(list.pop(), 'c');
  assert.deepEqual(toArray(list), ['a', 'b']);
});

test('pop on a single element list empties it', (t) => {
  t.mock.method(console, 'error', () => {});
  const list = listOf('a');
  assert.equal(list.pop(), 'a');
  assert.deepEqual(toArray(list), []);
  assert.equal(list.pop(), undefined);
});

test('printAll includes the last element', () => {
  assert.equal(capture(() => listOf('a', 'b').printAll()), 'List = a b');
});

test('supports the built-in iteration protocol', () => {
  assert.deepEqual([...listOf(1, 2, 3)], [1, 2, 3]);
});

test('independent iterators do not share position', () => {
  const list = listOf('a', 'b');
  const first = list.getIterator();
  first.next();
  assert.equal(list.getIterator().next(), 'a');
  assert.equal(first.next(), 'b');
});
