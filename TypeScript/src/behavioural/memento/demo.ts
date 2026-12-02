import { Editor } from './editor.ts';

export function main(): void {
  const editor = new Editor();
  editor.write('Hello');
  editor.write('Hello, World');
  editor.write('Hello, World!!!');
  console.log(`Current: ${editor.content}`);
  editor.undo();
  console.log(`Current: ${editor.content}`);
  editor.undo();
  console.log(`Current: ${editor.content}`);
}

if (import.meta.main) main();
