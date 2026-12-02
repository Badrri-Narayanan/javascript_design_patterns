export type Variables = ReadonlyMap<string, number>;

export interface Expression {
  interpret(variables: Variables): number;
}

export class NumberExpression implements Expression {
  readonly #value: number;

  constructor(value: number) {
    this.#value = value;
  }

  interpret(): number {
    return this.#value;
  }

  toString(): string {
    return String(this.#value);
  }
}

export class VariableExpression implements Expression {
  readonly #name: string;

  constructor(name: string) {
    this.#name = name;
  }

  interpret(variables: Variables): number {
    const value = variables.get(this.#name);
    if (value === undefined) throw new Error(`No value given for variable '${this.#name}'`);
    return value;
  }

  toString(): string {
    return this.#name;
  }
}

export abstract class BinaryExpression implements Expression {
  readonly #left: Expression;
  readonly #right: Expression;
  readonly #symbol: string;
  readonly #operator: (a: number, b: number) => number;

  protected constructor(left: Expression, right: Expression, symbol: string, operator: (a: number, b: number) => number) {
    this.#left = left;
    this.#right = right;
    this.#symbol = symbol;
    this.#operator = operator;
  }

  interpret(variables: Variables): number {
    return this.#operator(this.#left.interpret(variables), this.#right.interpret(variables));
  }

  toString(): string {
    return `(${this.#left} ${this.#symbol} ${this.#right})`;
  }
}

export class AddExpression extends BinaryExpression {
  constructor(left: Expression, right: Expression) {
    super(left, right, '+', (a, b) => a + b);
  }
}

export class SubtractExpression extends BinaryExpression {
  constructor(left: Expression, right: Expression) {
    super(left, right, '-', (a, b) => a - b);
  }
}

export class MultiplyExpression extends BinaryExpression {
  constructor(left: Expression, right: Expression) {
    super(left, right, '*', (a, b) => a * b);
  }
}
