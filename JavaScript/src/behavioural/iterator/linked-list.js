class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

/**
 * A singly linked list that hides its nodes. Callers traverse it with the classic GoF iterator from
 * getIterator(), or with JavaScript's own iterator protocol (for...of, spread), which is the same pattern built in.
 */
export class LinkedList {
  #head = null;

  add(data) {
    const node = new Node(data);
    if (!this.#head) {
      this.#head = node;
      return;
    }
    let tail = this.#head;
    while (tail.next) tail = tail.next;
    tail.next = node;
  }

  pop() {
    if (!this.#head) {
      console.error('List is empty');
      return undefined;
    }
    if (!this.#head.next) {
      const { data } = this.#head;
      this.#head = null;
      return data;
    }
    let secondLast = this.#head;
    while (secondLast.next.next) secondLast = secondLast.next;
    const { data } = secondLast.next;
    secondLast.next = null;
    return data;
  }

  printAll() {
    if (!this.#head) {
      console.error('List is empty');
      return;
    }
    console.log(`List = ${[...this].join(' ')}`);
  }

  /** The explicit GoF iterator: { hasNext(), next() }. */
  getIterator() {
    let current = this.#head;
    return {
      hasNext: () => current !== null,
      next: () => {
        if (!current) return undefined;
        const { data } = current;
        current = current.next;
        return data;
      },
    };
  }

  *[Symbol.iterator]() {
    for (let node = this.#head; node; node = node.next) yield node.data;
  }
}
