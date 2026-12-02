export interface Image {
  readonly fileName: string;
  display(): void;
}

export class HighResolutionImage implements Image {
  readonly #fileName: string;

  constructor(fileName: string) {
    this.#fileName = fileName;
    console.log(`Loading ${fileName} from disk (slow)...`);
  }

  get fileName(): string {
    return this.#fileName;
  }

  display(): void {
    console.log(`Displaying ${this.#fileName}`);
  }
}

/** Stands in for a HighResolutionImage and creates it only the first time it is displayed. */
export class LazyImageProxy implements Image {
  readonly #fileName: string;
  #realImage: HighResolutionImage | undefined;

  constructor(fileName: string) {
    this.#fileName = fileName;
  }

  get fileName(): string {
    return this.#fileName;
  }

  display(): void {
    this.#realImage ??= new HighResolutionImage(this.#fileName);
    this.#realImage.display();
  }

  get loaded(): boolean {
    return this.#realImage !== undefined;
  }
}
