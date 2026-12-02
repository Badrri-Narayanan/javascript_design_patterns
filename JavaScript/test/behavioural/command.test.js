import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { AppendTextCommand, ClearCommand, CommandHistory, ToolbarButton } from '../../src/behavioural/command/commands.js';
import { Document } from '../../src/behavioural/command/document.js';

test('buttons execute their configured command', () => {
  const document = new Document();
  const hello = new ToolbarButton('Hello', new AppendTextCommand(document, 'Hello'), new CommandHistory());
  capture(() => {
    hello.click();
    hello.click();
  });
  assert.equal(document.content, 'HelloHello');
});

test('history undoes commands in reverse order', () => {
  const document = new Document();
  const history = new CommandHistory();
  const append = new ToolbarButton('Append', new AppendTextCommand(document, 'abc'), history);
  const clear = new ToolbarButton('Clear', new ClearCommand(document), history);
  capture(() => {
    append.click();
    clear.click();
  });
  assert.equal(document.content, '');
  history.undo();
  assert.equal(document.content, 'abc');
  history.undo();
  assert.equal(document.content, '');
  assert.equal(capture(() => history.undo()), 'Nothing to undo');
});
