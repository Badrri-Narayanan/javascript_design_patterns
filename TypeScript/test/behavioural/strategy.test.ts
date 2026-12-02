import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  AddOperation,
  Context,
  MultiplyOperation,
  SubtractOperation,
  type Strategy,
} from '../../src/behavioural/strategy/operations.ts';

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

test('any object with performOperation is a strategy', () => {
  const max: Strategy = { performOperation: (...operands) => Math.max(...operands) };
  assert.equal(new Context(max).execute(3, 9, 4), 9);
});
