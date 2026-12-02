// An Expression is any object with interpret(variables: Map<string, number>) and a readable toString().

export class NumberExpression {
  #value;

  constructor(value) {
    this.#value = value;
  }

  interpret() {
    return this.#value;
  }

  toString() {
    return String(this.#value);
  }
}

export class VariableExpression {
  #name;

  constructor(name) {
    this.#name = name;
  }

  interpret(variables) {
    const value = variables.get(this.#name);
    if (value === undefined) throw new Error(`No value given for variable '${this.#name}'`);
    return value;
  }

  toString() {
    return this.#name;
  }
}

export class BinaryExpression {
  #left;
  #right;
  #symbol;
  #operator;

  constructor(left, right, symbol, operator) {
    if (new.target === BinaryExpression) throw new TypeError('BinaryExpression is abstract');
    this.#left = left;
    this.#right = right;
    this.#symbol = symbol;
    this.#operator = operator;
  }

  interpret(variables) {
    return this.#operator(this.#left.interpret(variables), this.#right.interpret(variables));
  }

  toString() {
    return `(${this.#left} ${this.#symbol} ${this.#right})`;
  }
}

export class AddExpression extends BinaryExpression {
  constructor(left, right) {
    super(left, right, '+', (a, b) => a + b);
  }
}

export class SubtractExpression extends BinaryExpression {
  constructor(left, right) {
    super(left, right, '-', (a, b) => a - b);
  }
}

export class MultiplyExpression extends BinaryExpression {
  constructor(left, right) {
    super(left, right, '*', (a, b) => a * b);
  }
}
