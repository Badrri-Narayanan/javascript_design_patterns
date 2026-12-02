import { TextArea } from './text-area.js';

/** The caretaker: stores snapshots and decides when to restore one. */
export class Editor {
  #history = [];
  #textArea = new TextArea();

  constructor() {
    this.#history.push(this.#textArea.takeSnapshot());
  }

  write(text) {
    this.#textArea.text = text;
    this.#history.push(this.#textArea.takeSnapshot());
  }

  undo() {
    if (this.#history.length <= 1) {
      console.log('Nothing to undo');
      return;
    }
    console.log('Undoing...');
    this.#history.pop();
    this.#textArea.restore(this.#history.at(-1));
  }

  get content() {
    return this.#textArea.text;
  }
}
