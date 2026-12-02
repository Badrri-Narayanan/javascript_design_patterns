import type { Shape } from './shapes.ts';

export class ShapeRegistry {
  readonly #prototypes = new Map<string, Shape>();

  register(name: string, prototype: Shape): void {
    this.#prototypes.set(name, prototype);
  }

  create(name: string): Shape {
    const prototype = this.#prototypes.get(name);
    if (!prototype) throw new Error(`No prototype registered as '${name}'`);
    return prototype.copy();
  }
}
