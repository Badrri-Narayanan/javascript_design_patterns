export abstract class DocumentHandler {
  readonly #next: DocumentHandler | null;

  protected constructor(next: DocumentHandler | null) {
    this.#next = next;
  }

  /** Default behaviour: hand the request to the next handler, or report that nobody could open it. */
  openDocument(fileName: string): void {
    if (this.#next) this.#next.openDocument(fileName);
    else console.log(`No handler can open ${fileName}`);
  }

  protected static hasExtension(fileName: string, extension: string): boolean {
    return fileName.toLowerCase().endsWith(`.${extension}`);
  }
}

export class SlideshowDocumentHandler extends DocumentHandler {
  constructor(next: DocumentHandler | null) {
    super(next);
  }

  override openDocument(fileName: string): void {
    if (DocumentHandler.hasExtension(fileName, 'ppt')) console.log(`Opening the Slideshow document ${fileName}...`);
    else super.openDocument(fileName);
  }
}

export class SpreadsheetDocumentHandler extends DocumentHandler {
  constructor(next: DocumentHandler | null) {
    super(next);
  }

  override openDocument(fileName: string): void {
    if (DocumentHandler.hasExtension(fileName, 'xlsx')) console.log(`Opening the Spreadsheet document ${fileName}...`);
    else super.openDocument(fileName);
  }
}

export class TextDocumentHandler extends DocumentHandler {
  constructor(next: DocumentHandler | null) {
    super(next);
  }

  override openDocument(fileName: string): void {
    if (DocumentHandler.hasExtension(fileName, 'txt')) console.log(`Opening the Text document ${fileName}...`);
    else super.openDocument(fileName);
  }
}
