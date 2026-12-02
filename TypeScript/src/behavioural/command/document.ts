/** The receiver: the object the commands actually change. */
export class Document {
  #content = '';

  append(text: string): void {
    this.#content += text;
  }

  removeLast(length: number): void {
    this.#content = this.#content.slice(0, this.#content.length - length);
  }

  get content(): string {
    return this.#content;
  }

  set content(text: string) {
    this.#content = text;
  }
}
