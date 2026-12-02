export interface Button {
  render(): string;
}

export interface Checkbox {
  render(checked: boolean): string;
}

export interface ThemeFactory {
  createButton(label: string): Button;
  createCheckbox(label: string): Checkbox;
}

export class LightButton implements Button {
  readonly #label: string;

  constructor(label: string) {
    this.#label = label;
  }

  render(): string {
    return `[ ${this.#label} ]`;
  }
}

export class LightCheckbox implements Checkbox {
  readonly #label: string;

  constructor(label: string) {
    this.#label = label;
  }

  render(checked: boolean): string {
    return `${checked ? '[x] ' : '[ ] '}${this.#label}`;
  }
}

export class DarkButton implements Button {
  readonly #label: string;

  constructor(label: string) {
    this.#label = label;
  }

  render(): string {
    return `<< ${this.#label} >>`;
  }
}

export class DarkCheckbox implements Checkbox {
  readonly #label: string;

  constructor(label: string) {
    this.#label = label;
  }

  render(checked: boolean): string {
    return `${checked ? '(*) ' : '( ) '}${this.#label}`;
  }
}

export class LightThemeFactory implements ThemeFactory {
  createButton(label: string): Button {
    return new LightButton(label);
  }

  createCheckbox(label: string): Checkbox {
    return new LightCheckbox(label);
  }
}

export class DarkThemeFactory implements ThemeFactory {
  createButton(label: string): Button {
    return new DarkButton(label);
  }

  createCheckbox(label: string): Checkbox {
    return new DarkCheckbox(label);
  }
}
