import type { Document } from './document.ts';

export interface Command {
  execute(): void;
  undo(): void;
}

export class AppendTextCommand implements Command {
  readonly #document: Document;
  readonly #text: string;

  constructor(document: Document, text: string) {
    this.#document = document;
    this.#text = text;
  }

  execute(): void {
    this.#document.append(this.#text);
  }

  undo(): void {
    this.#document.removeLast(this.#text.length);
  }
}

export class ClearCommand implements Command {
  readonly #document: Document;
  #previousContent = '';

  constructor(document: Document) {
    this.#document = document;
  }

  execute(): void {
    this.#previousContent = this.#document.content;
    this.#document.content = '';
  }

  undo(): void {
    this.#document.content = this.#previousContent;
  }
}

export class CommandHistory {
  readonly #executed: Command[] = [];

  push(command: Command): void {
    this.#executed.push(command);
  }

  undo(): void {
    const command = this.#executed.pop();
    if (!command) {
      console.log('Nothing to undo');
      return;
    }
    command.undo();
  }
}

/** The invoker: knows only that it holds a command, not what the command does. */
export class ToolbarButton {
  readonly #label: string;
  readonly #command: Command;
  readonly #history: CommandHistory;

  constructor(label: string, command: Command, history: CommandHistory) {
    this.#label = label;
    this.#command = command;
    this.#history = history;
  }

  click(): void {
    console.log(`[${this.#label}] clicked`);
    this.#command.execute();
    this.#history.push(this.#command);
  }
}
