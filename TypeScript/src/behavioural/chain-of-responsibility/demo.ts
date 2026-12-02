import { SlideshowDocumentHandler, SpreadsheetDocumentHandler, TextDocumentHandler } from './document-handlers.ts';

export function main(): void {
  const documentHandler = new SlideshowDocumentHandler(new SpreadsheetDocumentHandler(new TextDocumentHandler(null)));
  documentHandler.openDocument('budget.v2.xlsx');
  documentHandler.openDocument('notes.txt');
  documentHandler.openDocument('README');
}

if (import.meta.main) main();
