import { AddOperation, Context, MultiplyOperation, SubtractOperation } from './operations.js';

export function main() {
  const context = new Context(new AddOperation());
  console.log(`4 + 5 = ${context.execute(4, 5)}`);
  context.strategy = new SubtractOperation();
  console.log(`10 - 4 - 2 = ${context.execute(10, 4, 2)}`);
  context.strategy = new MultiplyOperation();
  console.log(`6 * 5 * 4 * 3 * 2 = ${context.execute(6, 5, 4, 3, 2)}`);
}

if (import.meta.main) main();
