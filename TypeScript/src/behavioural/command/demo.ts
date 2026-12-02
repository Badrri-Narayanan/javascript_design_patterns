import { AppendTextCommand, ClearCommand, CommandHistory, ToolbarButton } from './commands.ts';
import { Document } from './document.ts';

export function main(): void {
  const letter = new Document();
  const history = new CommandHistory();
  const greet = new ToolbarButton('Insert greeting', new AppendTextCommand(letter, 'Dear team, '), history);
  const sign = new ToolbarButton('Insert signature', new AppendTextCommand(letter, 'Regards'), history);
  const clear = new ToolbarButton('Clear', new ClearCommand(letter), history);

  greet.click();
  sign.click();
  console.log(`Document: ${letter.content}`);
  clear.click();
  console.log(`Document: ${letter.content}`);
  history.undo();
  console.log(`After undo: ${letter.content}`);
  history.undo();
  console.log(`After undo: ${letter.content}`);
}

if (import.meta.main) main();
