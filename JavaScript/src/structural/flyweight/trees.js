/** The flyweight: intrinsic state shared by every tree of the same kind. Create it through TreeTypeFactory. */
export class TreeType {
  #species;
  #color;
  #texture;

  constructor(species, color, texture) {
    this.#species = species;
    this.#color = color;
    this.#texture = texture;
    Object.freeze(this);
  }

  get species() {
    return this.#species;
  }

  draw(x, y) {
    return `${this.#species} (${this.#color}, ${this.#texture}) at (${x}, ${y})`;
  }
}

export class TreeTypeFactory {
  #cache = new Map();

  getTreeType(species, color, texture) {
    const key = `${species}|${color}|${texture}`;
    let type = this.#cache.get(key);
    if (!type) {
      type = new TreeType(species, color, texture);
      this.#cache.set(key, type);
    }
    return type;
  }

  cachedTypeCount() {
    return this.#cache.size;
  }
}

/** Extrinsic state (position) lives in each Tree; the heavy part is a shared TreeType. */
export class Tree {
  #x;
  #y;
  #type;

  constructor(x, y, type) {
    this.#x = x;
    this.#y = y;
    this.#type = type;
  }

  get type() {
    return this.#type;
  }

  draw() {
    return this.#type.draw(this.#x, this.#y);
  }
}

export class Forest {
  #factory = new TreeTypeFactory();
  #trees = [];

  plantTree(x, y, species, color, texture) {
    const tree = new Tree(x, y, this.#factory.getTreeType(species, color, texture));
    this.#trees.push(tree);
    return tree;
  }

  treeCount() {
    return this.#trees.length;
  }

  treeTypeCount() {
    return this.#factory.cachedTypeCount();
  }

  draw(limit) {
    return this.#trees.slice(0, limit).map((tree) => tree.draw());
  }
}
