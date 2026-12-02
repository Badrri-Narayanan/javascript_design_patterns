import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { Computer, type ComputerPartVisitor } from '../../src/behavioural/visitor/computer-parts.ts';
import { ComputerPartDisplayVisitor } from '../../src/behavioural/visitor/display-visitor.ts';

test('display visitor visits the computer and then every part', () => {
  assert.equal(
    capture(() => new Computer().accept(new ComputerPartDisplayVisitor())),
    'computer\nmouse\nkeyboard\nmonitor\ncpu',
  );
});

test('new operations need only a new visitor', () => {
  const counts = { computer: 0, parts: 0 };
  const counter: ComputerPartVisitor = {
    visitComputer: () => counts.computer++,
    visitMouse: () => counts.parts++,
    visitKeyboard: () => counts.parts++,
    visitMonitor: () => counts.parts++,
    visitCpu: () => counts.parts++,
  };
  new Computer().accept(counter);
  assert.deepEqual(counts, { computer: 1, parts: 4 });
});
