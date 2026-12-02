import { AddExpression, MultiplyExpression, NumberExpression, VariableExpression } from './expressions.js';
import { parse } from './expression-parser.js';

export function main() {
  const expression = new MultiplyExpression(
    new AddExpression(new VariableExpression('x'), new NumberExpression(2)),
    new VariableExpression('y'),
  );
  const xy = new Map([['x', 3], ['y', 4]]);
  console.log(`${expression} with x=3, y=4 = ${expression.interpret(xy)}`);

  const parsed = parse('price qty * discount -');
  const values = new Map([['price', 25], ['qty', 4], ['discount', 10]]);
  console.log(`${parsed} with price=25, qty=4, discount=10 = ${parsed.interpret(values)}`);
}

if (import.meta.main) main();
