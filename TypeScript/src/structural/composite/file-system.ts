export interface FileSystemNode {
  readonly name: string;
  readonly sizeInBytes: number;
  countFiles(): number;
  render(indent?: string): string[];
}

export class File implements FileSystemNode {
  readonly #name: string;
  readonly #sizeInBytes: number;

  constructor(name: string, sizeInBytes: number) {
    this.#name = name;
    this.#sizeInBytes = sizeInBytes;
  }

  get name(): string {
    return this.#name;
  }

  get sizeInBytes(): number {
    return this.#sizeInBytes;
  }

  countFiles(): number {
    return 1;
  }

  render(indent = ''): string[] {
    return [`${indent}${this.#name} (${this.#sizeInBytes} B)`];
  }
}

export class Directory implements FileSystemNode {
  readonly #name: string;
  readonly #children: FileSystemNode[] = [];

  constructor(name: string) {
    this.#name = name;
  }

  add(node: FileSystemNode): this {
    this.#children.push(node);
    return this;
  }

  remove(node: FileSystemNode): void {
    const index = this.#children.indexOf(node);
    if (index !== -1) this.#children.splice(index, 1);
  }

  get children(): FileSystemNode[] {
    return [...this.#children];
  }

  get name(): string {
    return this.#name;
  }

  get sizeInBytes(): number {
    return this.#children.reduce((sum, child) => sum + child.sizeInBytes, 0);
  }

  countFiles(): number {
    return this.#children.reduce((sum, child) => sum + child.countFiles(), 0);
  }

  render(indent = ''): string[] {
    return [
      `${indent}${this.#name}/ (${this.sizeInBytes} B)`,
      ...this.#children.flatMap((child) => child.render(`${indent}  `)),
    ];
  }
}
