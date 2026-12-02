import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AddOperation, Context, MultiplyOperation, SubtractOperation } from '../../src/behavioural/strategy/operations.js';

test('each operation computes its result', () => {
  assert.equal(new AddOperation().performOperation(4, 5), 9);
  assert.equal(new SubtractOperation().performOperation(10, 4, 2), 4);
  assert.equal(new MultiplyOperation().performOperation(6, 5, 4, 3, 2), 720);
});

test('subtract with no operands is rejected', () => {
  assert.throws(() => new SubtractOperation().performOperation(), /at least one operand/);
});

test('context delegates to the current strategy', () => {
  const context = new Context(new AddOperation());
  assert.equal(context.execute(2, 3), 5);
  context.strategy = new MultiplyOperation();
  assert.equal(context.execute(2, 3), 6);
});
