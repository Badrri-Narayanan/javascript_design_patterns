import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  AddExpression,
  MultiplyExpression,
  NumberExpression,
  VariableExpression,
} from '../../src/behavioural/interpreter/expressions.js';
import { parse } from '../../src/behavioural/interpreter/expression-parser.js';

const xy = new Map([['x', 3], ['y', 4]]);

test('interprets a hand-built tree', () => {
  const expression = new MultiplyExpression(
    new AddExpression(new VariableExpression('x'), new NumberExpression(2)),
    new VariableExpression('y'),
  );
  assert.equal(expression.interpret(xy), 20);
  assert.equal(String(expression), '((x + 2) * y)');
});

test('parses postfix into the same tree', () => {
  const expression = parse('x 2 + y *');
  assert.equal(String(expression), '((x + 2) * y)');
  assert.equal(expression.interpret(xy), 20);
});

test('subtraction keeps operand order', () => {
  assert.equal(parse('10 3 -').interpret(new Map()), 7);
});

test('rejects malformed input', () => {
  for (const input of ['1 +', '1 2', '', '1 2 /']) {
    assert.throws(() => parse(input), Error, input);
  }
});

test('operator lookup ignores inherited object keys', () => {
  assert.equal(String(parse('toString')), 'toString');
});

test('reports missing variables', () => {
  assert.throws(() => parse('x 1 +').interpret(new Map()), /No value given for variable 'x'/);
});
