// `as const` objects instead of `enum`: enums are not erasable syntax, and these work the same way at the call site.
export const Size = { SMALL: 'SMALL', MEDIUM: 'MEDIUM', LARGE: 'LARGE' } as const;
export type Size = (typeof Size)[keyof typeof Size];

export const Crust = { THIN: 'THIN', REGULAR: 'REGULAR', CHEESE_BURST: 'CHEESE_BURST' } as const;
export type Crust = (typeof Crust)[keyof typeof Crust];

const MAX_TOPPINGS = 5;

export class Pizza {
  readonly size: Size;
  readonly crust: Crust;
  readonly toppings: readonly string[];
  readonly hasExtraCheese: boolean;

  private constructor(builder: PizzaBuilder) {
    this.size = builder.size;
    this.crust = builder.crust;
    this.toppings = Object.freeze([...builder.toppings]);
    this.hasExtraCheese = builder.extraCheese;
  }

  static builder(size: Size): PizzaBuilder {
    return new PizzaBuilder(size, (b) => new Pizza(b));
  }

  toString(): string {
    const toppings = this.toppings.length === 0 ? 'no toppings' : this.toppings.join(', ');
    return `${this.size} ${this.crust} crust pizza with ${toppings}${this.hasExtraCheese ? ' and extra cheese' : ''}`;
  }
}

export class PizzaBuilder {
  readonly size: Size;
  crust: Crust = Crust.REGULAR;
  readonly toppings: string[] = [];
  extraCheese = false;
  readonly #create: (builder: PizzaBuilder) => Pizza;

  constructor(size: Size, create: (builder: PizzaBuilder) => Pizza) {
    this.size = size;
    this.#create = create;
  }

  withCrust(crust: Crust): this {
    this.crust = crust;
    return this;
  }

  topping(topping: string): this {
    this.toppings.push(topping);
    return this;
  }

  withExtraCheese(): this {
    this.extraCheese = true;
    return this;
  }

  build(): Pizza {
    if (this.toppings.length > MAX_TOPPINGS) throw new Error(`A pizza can have at most ${MAX_TOPPINGS} toppings`);
    if (this.crust === Crust.CHEESE_BURST && this.size === Size.SMALL)
      throw new Error('Cheese burst crust is not available for small pizzas');
    return this.#create(this);
  }
}
