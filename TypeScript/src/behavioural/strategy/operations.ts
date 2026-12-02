export interface Strategy {
  performOperation(...operands: number[]): number;
}

export class AddOperation implements Strategy {
  performOperation(...operands: number[]): number {
    return operands.reduce((sum, n) => sum + n, 0);
  }
}

export class SubtractOperation implements Strategy {
  performOperation(...operands: number[]): number {
    if (operands.length === 0) throw new Error('Subtraction needs at least one operand');
    const [first, ...rest] = operands;
    return rest.reduce((difference, n) => difference - n, first!);
  }
}

export class MultiplyOperation implements Strategy {
  performOperation(...operands: number[]): number {
    return operands.reduce((product, n) => product * n, 1);
  }
}

export class Context {
  #strategy: Strategy;

  constructor(strategy: Strategy) {
    this.#strategy = strategy;
  }

  set strategy(strategy: Strategy) {
    this.#strategy = strategy;
  }

  execute(...operands: number[]): number {
    return this.#strategy.performOperation(...operands);
  }
}
