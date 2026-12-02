import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { Editor } from '../../src/behavioural/memento/editor.js';
import { TextArea } from '../../src/behavioural/memento/text-area.js';

test('undo restores the previous snapshot', () => {
  const editor = new Editor();
  editor.write('first');
  editor.write('second');
  capture(() => editor.undo());
  assert.equal(editor.content, 'first');
});

test('undo after one write restores the empty document', () => {
  const editor = new Editor();
  editor.write('only');
  capture(() => editor.undo());
  assert.equal(editor.content, '');
});

test('undo with nothing written is a no-op', () => {
  const editor = new Editor();
  assert.equal(capture(() => editor.undo()), 'Nothing to undo');
  assert.equal(editor.content, '');
});

test('snapshots are opaque and immutable', () => {
  const snapshot = new TextArea().takeSnapshot();
  assert.deepEqual(Object.keys(snapshot), []);
  assert.ok(Object.isFrozen(snapshot));
});
