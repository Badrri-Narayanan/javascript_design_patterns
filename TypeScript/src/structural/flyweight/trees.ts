/** The flyweight: intrinsic state shared by every tree of the same kind. Create it through TreeTypeFactory. */
export class TreeType {
  readonly #species: string;
  readonly #color: string;
  readonly #texture: string;

  constructor(species: string, color: string, texture: string) {
    this.#species = species;
    this.#color = color;
    this.#texture = texture;
    Object.freeze(this);
  }

  get species(): string {
    return this.#species;
  }

  draw(x: number, y: number): string {
    return `${this.#species} (${this.#color}, ${this.#texture}) at (${x}, ${y})`;
  }
}

export class TreeTypeFactory {
  readonly #cache = new Map<string, TreeType>();

  getTreeType(species: string, color: string, texture: string): TreeType {
    const key = `${species}|${color}|${texture}`;
    let type = this.#cache.get(key);
    if (!type) {
      type = new TreeType(species, color, texture);
      this.#cache.set(key, type);
    }
    return type;
  }

  cachedTypeCount(): number {
    return this.#cache.size;
  }
}

/** Extrinsic state (position) lives in each Tree; the heavy part is a shared TreeType. */
export class Tree {
  readonly #x: number;
  readonly #y: number;
  readonly #type: TreeType;

  constructor(x: number, y: number, type: TreeType) {
    this.#x = x;
    this.#y = y;
    this.#type = type;
  }

  get type(): TreeType {
    return this.#type;
  }

  draw(): string {
    return this.#type.draw(this.#x, this.#y);
  }
}

export class Forest {
  readonly #factory = new TreeTypeFactory();
  readonly #trees: Tree[] = [];

  plantTree(x: number, y: number, species: string, color: string, texture: string): Tree {
    const tree = new Tree(x, y, this.#factory.getTreeType(species, color, texture));
    this.#trees.push(tree);
    return tree;
  }

  treeCount(): number {
    return this.#trees.length;
  }

  treeTypeCount(): number {
    return this.#factory.cachedTypeCount();
  }

  draw(limit: number): string[] {
    return this.#trees.slice(0, limit).map((tree) => tree.draw());
  }
}
