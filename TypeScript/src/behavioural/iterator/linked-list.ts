/** The Java-style iterator interface; JavaScript's own protocol is supported too via Symbol.iterator. */
export interface Iterator<T> {
  next(): T | undefined;
  hasNext(): boolean;
}

interface Node<T> {
  data: T;
  next: Node<T> | null;
}

export class LinkedList<T> implements Iterable<T> {
  #head: Node<T> | null = null;

  add(data: T): void {
    const node: Node<T> = { data, next: null };
    if (!this.#head) {
      this.#head = node;
      return;
    }
    let last = this.#head;
    while (last.next) last = last.next;
    last.next = node;
  }

  pop(): T | undefined {
    if (!this.#head) {
      console.error('List is empty');
      return undefined;
    }
    if (!this.#head.next) {
      const data = this.#head.data;
      this.#head = null;
      return data;
    }
    let secondLast = this.#head;
    while (secondLast.next!.next) secondLast = secondLast.next!;
    const data = secondLast.next!.data;
    secondLast.next = null;
    return data;
  }

  printAll(): void {
    if (!this.#head) {
      console.error('List is empty');
      return;
    }
    console.log(`List = ${[...this].join(' ')}`);
  }

  getIterator(): Iterator<T> {
    let current = this.#head;
    return {
      hasNext: () => current !== null,
      next: () => {
        if (!current) return undefined;
        const data = current.data;
        current = current.next;
        return data;
      },
    };
  }

  *[Symbol.iterator](): Generator<T> {
    for (let node = this.#head; node; node = node.next) yield node.data;
  }
}
