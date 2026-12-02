// An Image has a fileName and display().

export class HighResolutionImage {
  #fileName;

  constructor(fileName) {
    this.#fileName = fileName;
    console.log(`Loading ${fileName} from disk (slow)...`);
  }

  get fileName() {
    return this.#fileName;
  }

  display() {
    console.log(`Displaying ${this.#fileName}`);
  }
}

/** Stands in for a HighResolutionImage and creates it only the first time it is displayed. */
export class LazyImageProxy {
  #fileName;
  #realImage;

  constructor(fileName) {
    this.#fileName = fileName;
  }

  get fileName() {
    return this.#fileName;
  }

  display() {
    this.#realImage ??= new HighResolutionImage(this.#fileName);
    this.#realImage.display();
  }

  get loaded() {
    return this.#realImage !== undefined;
  }
}
