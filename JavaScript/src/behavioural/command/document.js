/** The receiver: the object the commands actually change. */
export class Document {
  #content = '';

  append(text) {
    this.#content += text;
  }

  removeLast(length) {
    this.#content = this.#content.slice(0, this.#content.length - length);
  }

  get content() {
    return this.#content;
  }

  set content(text) {
    this.#content = text;
  }
}
