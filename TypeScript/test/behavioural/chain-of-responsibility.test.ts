import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import {
  SlideshowDocumentHandler,
  SpreadsheetDocumentHandler,
  TextDocumentHandler,
} from '../../src/behavioural/chain-of-responsibility/document-handlers.ts';

const chain = new SlideshowDocumentHandler(new SpreadsheetDocumentHandler(new TextDocumentHandler(null)));
const open = (fileName: string) => capture(() => chain.openDocument(fileName));

test('each handler opens its own type', () => {
  assert.equal(open('deck.ppt'), 'Opening the Slideshow document deck.ppt...');
  assert.equal(open('sheet.xlsx'), 'Opening the Spreadsheet document sheet.xlsx...');
  assert.equal(open('notes.txt'), 'Opening the Text document notes.txt...');
});

test('uses only the last extension of a dotted name', () => {
  assert.equal(open('budget.v2.XLSX'), 'Opening the Spreadsheet document budget.v2.XLSX...');
});

test('reports files no handler supports', () => {
  assert.equal(open('README'), 'No handler can open README');
  assert.equal(open('photo.png'), 'No handler can open photo.png');
});
