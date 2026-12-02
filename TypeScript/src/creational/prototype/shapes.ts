export abstract class Shape {
  x = 0;
  y = 0;
  color: string;
  tags: string[];

  /** Pass a colour to create a new shape, or another Shape to copy it (the copy-constructor idiom). */
  protected constructor(colorOrSource: string | Shape) {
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

  abstract copy(): Shape;

  abstract area(): number;

  moveTo(x: number, y: number): void {
    this.x = x;
    this.y = y;
  }

  toString(): string {
    return `${this.color} ${this.constructor.name} at (${this.x}, ${this.y}), area ${this.area().toFixed(2)}, tags [${this.tags.join(', ')}]`;
  }
}

export class Circle extends Shape {
  readonly #radius: number;

  constructor(color: string, radius: number);
  constructor(source: Circle);
  constructor(colorOrSource: string | Circle, radius = 0) {
    super(colorOrSource);
    this.#radius = colorOrSource instanceof Circle ? colorOrSource.#radius : radius;
  }

  override copy(): Circle {
    return new Circle(this);
  }

  override area(): number {
    return Math.PI * this.#radius * this.#radius;
  }
}

export class Rectangle extends Shape {
  readonly #width: number;
  readonly #height: number;

  constructor(color: string, width: number, height: number);
  constructor(source: Rectangle);
  constructor(colorOrSource: string | Rectangle, width = 0, height = 0) {
    super(colorOrSource);
    const source = colorOrSource instanceof Rectangle ? colorOrSource : undefined;
    this.#width = source ? source.#width : width;
    this.#height = source ? source.#height : height;
  }

  override copy(): Rectangle {
    return new Rectangle(this);
  }

  override area(): number {
    return this.#width * this.#height;
  }
}
