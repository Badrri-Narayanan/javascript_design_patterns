// File (leaf) and Directory (composite) share the same operations: name, sizeInBytes, countFiles(), render(indent).

export class File {
  #name;
  #sizeInBytes;

  constructor(name, sizeInBytes) {
    this.#name = name;
    this.#sizeInBytes = sizeInBytes;
  }

  get name() {
    return this.#name;
  }

  get sizeInBytes() {
    return this.#sizeInBytes;
  }

  countFiles() {
    return 1;
  }

  render(indent = '') {
    return [`${indent}${this.#name} (${this.#sizeInBytes} B)`];
  }
}

export class Directory {
  #name;
  #children = [];

  constructor(name) {
    this.#name = name;
  }

  add(node) {
    this.#children.push(node);
    return this;
  }

  remove(node) {
    const index = this.#children.indexOf(node);
    if (index !== -1) this.#children.splice(index, 1);
  }

  get children() {
    return [...this.#children];
  }

  get name() {
    return this.#name;
  }

  get sizeInBytes() {
    return this.#children.reduce((sum, child) => sum + child.sizeInBytes, 0);
  }

  countFiles() {
    return this.#children.reduce((sum, child) => sum + child.countFiles(), 0);
  }

  render(indent = '') {
    return [
      `${indent}${this.#name}/ (${this.sizeInBytes} B)`,
      ...this.#children.flatMap((child) => child.render(`${indent}  `)),
    ];
  }
}
