export class Shape {
  x = 0;
  y = 0;
  color;
  tags;

  /** Pass a colour to create a new shape, or another Shape to copy it (the copy-constructor idiom). */
  constructor(colorOrSource) {
    if (new.target === Shape) throw new TypeError('Shape is abstract');
    if (colorOrSource instanceof Shape) {
      this.x = colorOrSource.x;
      this.y = colorOrSource.y;
      this.color = colorOrSource.color;
      this.tags = [...colorOrSource.tags];
    } else {
      this.color = colorOrSource;
      this.tags = [];
    }
  }

  copy() {
    throw new Error(`${this.constructor.name} must implement copy()`);
  }

  area() {
    throw new Error(`${this.constructor.name} must implement area()`);
  }

  moveTo(x, y) {
    this.x = x;
    this.y = y;
  }

  toString() {
    return `${this.color} ${this.constructor.name} at (${this.x}, ${this.y}), area ${this.area().toFixed(2)}, tags [${this.tags.join(', ')}]`;
  }
}

export class Circle extends Shape {
  #radius;

  constructor(colorOrSource, radius) {
    super(colorOrSource);
    this.#radius = colorOrSource instanceof Circle ? colorOrSource.#radius : radius;
  }

  copy() {
    return new Circle(this);
  }

  area() {
    return Math.PI * this.#radius * this.#radius;
  }
}

export class Rectangle extends Shape {
  #width;
  #height;

  constructor(colorOrSource, width, height) {
    super(colorOrSource);
    const source = colorOrSource instanceof Rectangle ? colorOrSource : undefined;
    this.#width = source ? source.#width : width;
    this.#height = source ? source.#height : height;
  }

  copy() {
    return new Rectangle(this);
  }

  area() {
    return this.#width * this.#height;
  }
}
