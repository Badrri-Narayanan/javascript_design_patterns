import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { Editor } from '../../src/behavioural/memento/editor.ts';
import { TextArea } from '../../src/behavioural/memento/text-area.ts';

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
  const output = capture(() => {
    editor.undo();
    editor.undo();
  });
  assert.equal(editor.content, '');
  assert.equal(output, 'Nothing to undo\nNothing to undo');
});

test('a memento exposes none of its state', () => {
  const area = new TextArea();
  area.text = 'secret';
  const memento = area.takeSnapshot();
  assert.deepEqual(Object.keys(memento), []);
  assert.equal(JSON.stringify(memento), '{}');
});
