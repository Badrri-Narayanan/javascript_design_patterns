import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../../src/behavioural/interpreter/expression-parser.ts';
import {
  AddExpression,
  MultiplyExpression,
  NumberExpression,
  VariableExpression,
} from '../../src/behavioural/interpreter/expressions.ts';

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
  assert.throws(() => parse('1 +'), /needs two operands/);
  assert.throws(() => parse('1 2'), /Malformed expression/);
  assert.throws(() => parse(''), /Unexpected token/);
  assert.throws(() => parse('1 2 /'), /Unexpected token: '\/'/);
});

test('reports missing variables', () => {
  assert.throws(() => parse('x 1 +').interpret(new Map()), /No value given for variable 'x'/);
});
