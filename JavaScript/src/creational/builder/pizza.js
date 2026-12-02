export const Size = Object.freeze({ SMALL: 'SMALL', MEDIUM: 'MEDIUM', LARGE: 'LARGE' });
export const Crust = Object.freeze({ THIN: 'THIN', REGULAR: 'REGULAR', CHEESE_BURST: 'CHEESE_BURST' });

const MAX_TOPPINGS = 5;

export class Pizza {
  #size;
  #crust;
  #toppings;
  #extraCheese;

  // Only the builder should call this; JavaScript has no private constructors, so use Pizza.builder().
  constructor(builder) {
    this.#size = builder.size;
    this.#crust = builder.crust;
    this.#toppings = Object.freeze([...builder.toppings]);
    this.#extraCheese = builder.extraCheese;
  }

  static builder(size) {
    return new PizzaBuilder(size);
  }

  get size() {
    return this.#size;
  }

  get crust() {
    return this.#crust;
  }

  get toppings() {
    return this.#toppings;
  }

  get hasExtraCheese() {
    return this.#extraCheese;
  }

  toString() {
    const toppings = this.#toppings.length === 0 ? 'no toppings' : this.#toppings.join(', ');
    return `${this.#size} ${this.#crust} crust pizza with ${toppings}${this.#extraCheese ? ' and extra cheese' : ''}`;
  }
}

export class PizzaBuilder {
  size;
  crust = Crust.REGULAR;
  toppings = [];
  extraCheese = false;

  constructor(size) {
    if (!Object.values(Size).includes(size)) throw new TypeError(`Unknown size: ${size}`);
    this.size = size;
  }

  withCrust(crust) {
    if (!Object.values(Crust).includes(crust)) throw new TypeError(`Unknown crust: ${crust}`);
    this.crust = crust;
    return this;
  }

  topping(topping) {
    this.toppings.push(topping);
    return this;
  }

  withExtraCheese() {
    this.extraCheese = true;
    return this;
  }

  build() {
    if (this.toppings.length > MAX_TOPPINGS) throw new Error(`A pizza can have at most ${MAX_TOPPINGS} toppings`);
    if (this.crust === Crust.CHEESE_BURST && this.size === Size.SMALL)
      throw new Error('Cheese burst crust is not available for small pizzas');
    return new Pizza(this);
  }
}
