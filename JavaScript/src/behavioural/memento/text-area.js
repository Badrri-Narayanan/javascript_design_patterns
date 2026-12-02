let readSavedText;

/**
 * An immutable snapshot. Its state is an ES private field, and only this module can read it through
 * readSavedText, so caretakers like Editor can hold mementos but never look inside them.
 */
class Memento {
  #text;

  constructor(text) {
    this.#text = text;
    Object.freeze(this);
  }

  static {
    readSavedText = (memento) => memento.#text;
  }
}

/** The originator. */
export class TextArea {
  #text = '';

  set text(text) {
    this.#text = text;
  }

  get text() {
    return this.#text;
  }

  takeSnapshot() {
    return new Memento(this.#text);
  }

  restore(memento) {
    this.#text = readSavedText(memento);
  }
}
