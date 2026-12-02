import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Directory, File } from '../../src/structural/composite/file-system.js';

const sampleTree = () =>
  new Directory('root').add(new File('a.txt', 10)).add(new Directory('docs').add(new File('b.txt', 20)).add(new Directory('empty')));

test('leaf and composite share the same operations', () => {
  const file = new File('solo.txt', 5);
  const tree = sampleTree();
  assert.equal(file.sizeInBytes, 5);
  assert.equal(file.countFiles(), 1);
  assert.equal(tree.sizeInBytes, 30);
  assert.equal(tree.countFiles(), 2);
});

test('renders the whole tree recursively', () => {
  assert.deepEqual(sampleTree().render(), [
    'root/ (30 B)',
    '  a.txt (10 B)',
    '  docs/ (20 B)',
    '    b.txt (20 B)',
    '    empty/ (0 B)',
  ]);
});

test('removing a child updates totals', () => {
  const dir = new Directory('dir');
  const big = new File('big.bin', 1_000);
  dir.add(big).add(new File('small.txt', 1));
  dir.remove(big);
  assert.equal(dir.sizeInBytes, 1);
  assert.equal(dir.children.length, 1);
});

test('children returns a copy', () => {
  const dir = new Directory('dir').add(new File('a', 1));
  dir.children.push(new File('b', 2));
  assert.equal(dir.children.length, 1);
});
