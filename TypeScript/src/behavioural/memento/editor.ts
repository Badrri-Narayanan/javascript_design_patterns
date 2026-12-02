import { TextArea, type Memento } from './text-area.ts';

/** The caretaker: stores snapshots without looking inside them. */
export class Editor {
  readonly #history: Memento[] = [];
  readonly #textArea = new TextArea();

  constructor() {
    this.#history.push(this.#textArea.takeSnapshot());
  }

  write(text: string): void {
    this.#textArea.text = text;
    this.#history.push(this.#textArea.takeSnapshot());
  }

  undo(): void {
    if (this.#history.length <= 1) {
      console.log('Nothing to undo');
      return;
    }
    console.log('Undoing...');
    this.#history.pop();
    this.#textArea.restore(this.#history.at(-1)!);
  }

  get content(): string {
    return this.#textArea.text;
  }
}
