import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { LinkedList } from '../../src/behavioural/iterator/linked-list.ts';

function toArray<T>(list: LinkedList<T>): T[] {
  const items: T[] = [];
  const it = list.getIterator();
  while (it.hasNext()) items.push(it.next()!);
  return items;
}

function listOf(...items: string[]): LinkedList<string> {
  const list = new LinkedList<string>();
  for (const item of items) list.add(item);
  return list;
}

test('iterates in insertion order', () => {
  assert.deepEqual(toArray(listOf('a', 'b', 'c')), ['a', 'b', 'c']);
});

test('pop removes and returns the last element', () => {
  const list = listOf('a', 'b', 'c');
  assert.equal(list.pop(), 'c');
  assert.deepEqual(toArray(list), ['a', 'b']);
});

test('pop on a single element list empties it', (t) => {
  const list = listOf('a');
  assert.equal(list.pop(), 'a');
  assert.deepEqual(toArray(list), []);
  t.mock.method(console, 'error', () => {});
  assert.equal(list.pop(), undefined);
});

test('printAll includes the last element', () => {
  assert.equal(
    capture(() => listOf('a', 'b').printAll()),
    'List = a b',
  );
});

test('supports the built-in iteration protocol', () => {
  const list = listOf('a', 'b', 'c');
  assert.deepEqual([...list], ['a', 'b', 'c']);
  const seen: string[] = [];
  for (const item of list) seen.push(item);
  assert.deepEqual(seen, ['a', 'b', 'c']);
});
