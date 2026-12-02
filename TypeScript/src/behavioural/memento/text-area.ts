// Assigned in Memento's static block; only code in this module can read a memento's saved text.
let readSavedText: (memento: Memento) => string;

/** Opaque snapshot: callers can hold and pass it around, but cannot see or change what is inside. */
class Memento {
  readonly #text: string;

  constructor(text: string) {
    this.#text = text;
    Object.freeze(this);
  }

  static {
    readSavedText = (memento) => memento.#text;
  }
}

export type { Memento };

export class TextArea {
  #text = '';

  set text(text: string) {
    this.#text = text;
  }

  get text(): string {
    return this.#text;
  }

  takeSnapshot(): Memento {
    return new Memento(this.#text);
  }

  restore(memento: Memento): void {
    this.#text = readSavedText(memento);
  }
}
