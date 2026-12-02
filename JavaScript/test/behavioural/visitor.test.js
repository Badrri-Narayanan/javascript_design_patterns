import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { Computer } from '../../src/behavioural/visitor/computer-parts.js';
import { ComputerPartDisplayVisitor } from '../../src/behavioural/visitor/display-visitor.js';

test('display visitor visits the computer and then every part', () => {
  assert.equal(capture(() => new Computer().accept(new ComputerPartDisplayVisitor())), 'computer\nmouse\nkeyboard\nmonitor\ncpu');
});

test('new operations need no change to the parts', () => {
  const counts = {};
  const counter = new Proxy({}, { get: (_, method) => () => (counts[method] = (counts[method] ?? 0) + 1) });
  new Computer().accept(counter);
  assert.deepEqual(counts, { visitComputer: 1, visitMouse: 1, visitKeyboard: 1, visitMonitor: 1, visitCpu: 1 });
});
