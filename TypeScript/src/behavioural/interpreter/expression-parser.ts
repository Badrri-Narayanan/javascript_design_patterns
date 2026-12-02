import {
  AddExpression,
  MultiplyExpression,
  NumberExpression,
  SubtractExpression,
  VariableExpression,
  type Expression,
} from './expressions.ts';

function combine(operator: string, left: Expression, right: Expression): Expression {
  switch (operator) {
    case '+':
      return new AddExpression(left, right);
    case '-':
      return new SubtractExpression(left, right);
    default:
      return new MultiplyExpression(left, right);
  }
}

function operand(token: string): Expression {
  if (/^-?\d+$/.test(token)) return new NumberExpression(Number.parseInt(token, 10));
  if (/^[A-Za-z]\w*$/.test(token)) return new VariableExpression(token);
  throw new Error(`Unexpected token: '${token}'`);
}

/** Builds an expression tree from postfix (reverse Polish) notation, e.g. "x 2 + y *" for (x + 2) * y. */
export function parse(postfix: string): Expression {
  const stack: Expression[] = [];
  for (const token of postfix.trim().split(/\s+/)) {
    if (token === '+' || token === '-' || token === '*') {
      if (stack.length < 2) throw new Error(`Operator '${token}' needs two operands`);
      const right = stack.pop()!;
      const left = stack.pop()!;
      stack.push(combine(token, left, right));
    } else {
      stack.push(operand(token));
    }
  }
  if (stack.length !== 1) throw new Error(`Malformed expression: '${postfix}'`);
  return stack[0]!;
}
