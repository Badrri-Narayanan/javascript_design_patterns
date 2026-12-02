export interface Beverage {
  readonly description: string;
  readonly costInRupees: number;
}

export class Tea implements Beverage {
  get description(): string {
    return 'Tea';
  }

  get costInRupees(): number {
    return 20;
  }
}

export class Coffee implements Beverage {
  get description(): string {
    return 'Filter coffee';
  }

  get costInRupees(): number {
    return 30;
  }
}

export abstract class BeverageDecorator implements Beverage {
  readonly #beverage: Beverage;
  readonly #addOn: string;
  readonly #addOnCost: number;

  protected constructor(beverage: Beverage, addOn: string, addOnCost: number) {
    this.#beverage = beverage;
    this.#addOn = addOn;
    this.#addOnCost = addOnCost;
  }

  get description(): string {
    return `${this.#beverage.description}, ${this.#addOn}`;
  }

  get costInRupees(): number {
    return this.#beverage.costInRupees + this.#addOnCost;
  }
}

export class Milk extends BeverageDecorator {
  constructor(beverage: Beverage) {
    super(beverage, 'milk', 10);
  }
}

export class Sugar extends BeverageDecorator {
  constructor(beverage: Beverage) {
    super(beverage, 'sugar', 5);
  }
}

export class Cardamom extends BeverageDecorator {
  constructor(beverage: Beverage) {
    super(beverage, 'cardamom', 8);
  }
}

export class ExtraShot extends BeverageDecorator {
  constructor(beverage: Beverage) {
    super(beverage, 'extra shot', 15);
  }
}
