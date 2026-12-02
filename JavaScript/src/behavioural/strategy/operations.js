// A Strategy is any object with performOperation(...operands). In JavaScript a plain function would do the same job;
// the classes keep the shape of the classic pattern.

export class AddOperation {
  performOperation(...operands) {
    return operands.reduce((sum, n) => sum + n, 0);
  }
}

export class SubtractOperation {
  performOperation(...operands) {
    if (operands.length === 0) throw new Error('Subtraction needs at least one operand');
    const [first, ...rest] = operands;
    return rest.reduce((difference, n) => difference - n, first);
  }
}

export class MultiplyOperation {
  performOperation(...operands) {
    return operands.reduce((product, n) => product * n, 1);
  }
}

export class Context {
  #strategy;

  constructor(strategy) {
    this.#strategy = strategy;
  }

  set strategy(strategy) {
    this.#strategy = strategy;
  }

  execute(...operands) {
    return this.#strategy.performOperation(...operands);
  }
}
