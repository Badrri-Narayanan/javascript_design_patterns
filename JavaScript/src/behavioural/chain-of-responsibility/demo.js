import { SlideshowDocumentHandler, SpreadsheetDocumentHandler, TextDocumentHandler } from './document-handlers.js';

export function main() {
  const documentHandler = new SlideshowDocumentHandler(new SpreadsheetDocumentHandler(new TextDocumentHandler()));
  documentHandler.openDocument('budget.v2.xlsx');
  documentHandler.openDocument('notes.txt');
  documentHandler.openDocument('README');
}

if (import.meta.main) main();
