// A Command is any object with execute() and undo().

export class AppendTextCommand {
  #document;
  #text;

  constructor(document, text) {
    this.#document = document;
    this.#text = text;
  }

  execute() {
    this.#document.append(this.#text);
  }

  undo() {
    this.#document.removeLast(this.#text.length);
  }
}

export class ClearCommand {
  #document;
  #previousContent = '';

  constructor(document) {
    this.#document = document;
  }

  execute() {
    this.#previousContent = this.#document.content;
    this.#document.content = '';
  }

  undo() {
    this.#document.content = this.#previousContent;
  }
}

export class CommandHistory {
  #executed = [];

  push(command) {
    this.#executed.push(command);
  }

  undo() {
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
  #label;
  #command;
  #history;

  constructor(label, command, history) {
    this.#label = label;
    this.#command = command;
    this.#history = history;
  }

  click() {
    console.log(`[${this.#label}] clicked`);
    this.#command.execute();
    this.#history.push(this.#command);
  }
}
