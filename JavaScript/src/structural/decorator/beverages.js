// A Beverage is anything with a description and a costInRupees.

export class Tea {
  get description() {
    return 'Tea';
  }

  get costInRupees() {
    return 20;
  }
}

export class Coffee {
  get description() {
    return 'Filter coffee';
  }

  get costInRupees() {
    return 30;
  }
}

export class BeverageDecorator {
  #beverage;
  #addOn;
  #addOnCost;

  constructor(beverage, addOn, addOnCost) {
    if (new.target === BeverageDecorator) throw new TypeError('BeverageDecorator is abstract');
    this.#beverage = beverage;
    this.#addOn = addOn;
    this.#addOnCost = addOnCost;
  }

  get description() {
    return `${this.#beverage.description}, ${this.#addOn}`;
  }

  get costInRupees() {
    return this.#beverage.costInRupees + this.#addOnCost;
  }
}

export class Milk extends BeverageDecorator {
  constructor(beverage) {
    super(beverage, 'milk', 10);
  }
}

export class Sugar extends BeverageDecorator {
  constructor(beverage) {
    super(beverage, 'sugar', 5);
  }
}

export class Cardamom extends BeverageDecorator {
  constructor(beverage) {
    super(beverage, 'cardamom', 8);
  }
}

export class ExtraShot extends BeverageDecorator {
  constructor(beverage) {
    super(beverage, 'extra shot', 15);
  }
}
