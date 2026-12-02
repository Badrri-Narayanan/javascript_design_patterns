import {
  AddExpression,
  MultiplyExpression,
  NumberExpression,
  SubtractExpression,
  VariableExpression,
} from './expressions.js';

const OPERATORS = {
  '+': (left, right) => new AddExpression(left, right),
  '-': (left, right) => new SubtractExpression(left, right),
  '*': (left, right) => new MultiplyExpression(left, right),
};

function operand(token) {
  if (/^-?\d+$/.test(token)) return new NumberExpression(Number.parseInt(token, 10));
  if (/^[A-Za-z]\w*$/.test(token)) return new VariableExpression(token);
  throw new Error(`Unexpected token: '${token}'`);
}

/** Builds an expression tree from postfix (reverse Polish) notation, e.g. "x 2 + y *" for (x + 2) * y. */
export function parse(postfix) {
  const stack = [];
  for (const token of postfix.trim().split(/\s+/)) {
    const combine = Object.hasOwn(OPERATORS, token) ? OPERATORS[token] : undefined;
    if (combine) {
      if (stack.length < 2) throw new Error(`Operator '${token}' needs two operands`);
      const right = stack.pop();
      const left = stack.pop();
      stack.push(combine(left, right));
    } else {
      stack.push(operand(token));
    }
  }
  if (stack.length !== 1) throw new Error(`Malformed expression: '${postfix}'`);
  return stack[0];
}
