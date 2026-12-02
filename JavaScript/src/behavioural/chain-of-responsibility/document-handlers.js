const hasExtension = (fileName, extension) => fileName.toLowerCase().endsWith(`.${extension}`);

export class DocumentHandler {
  #next;

  constructor(next = null) {
    if (new.target === DocumentHandler) throw new TypeError('DocumentHandler is abstract');
    this.#next = next;
  }

  /** Default behaviour: pass the request on, or report that nobody in the chain could handle it. */
  openDocument(fileName) {
    if (this.#next) this.#next.openDocument(fileName);
    else console.log(`No handler can open ${fileName}`);
  }
}

export class SlideshowDocumentHandler extends DocumentHandler {
  openDocument(fileName) {
    if (hasExtension(fileName, 'ppt')) console.log(`Opening the Slideshow document ${fileName}...`);
    else super.openDocument(fileName);
  }
}

export class SpreadsheetDocumentHandler extends DocumentHandler {
  openDocument(fileName) {
    if (hasExtension(fileName, 'xlsx')) console.log(`Opening the Spreadsheet document ${fileName}...`);
    else super.openDocument(fileName);
  }
}

export class TextDocumentHandler extends DocumentHandler {
  openDocument(fileName) {
    if (hasExtension(fileName, 'txt')) console.log(`Opening the Text document ${fileName}...`);
    else super.openDocument(fileName);
  }
}
