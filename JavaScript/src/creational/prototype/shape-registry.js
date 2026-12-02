export class ShapeRegistry {
  #prototypes = new Map();

  register(name, prototype) {
    this.#prototypes.set(name, prototype);
  }

  create(name) {
    const prototype = this.#prototypes.get(name);
    if (!prototype) throw new Error(`No prototype registered as '${name}'`);
    return prototype.copy();
  }
}
