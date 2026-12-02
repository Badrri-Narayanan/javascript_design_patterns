import type { Button, Checkbox, ThemeFactory } from './theme.ts';

/** The client: it only knows the abstract factory and products, never a concrete theme. */
export class SettingsScreen {
  readonly #saveButton: Button;
  readonly #notificationsCheckbox: Checkbox;

  constructor(factory: ThemeFactory) {
    this.#saveButton = factory.createButton('Save');
    this.#notificationsCheckbox = factory.createCheckbox('Enable notifications');
  }

  render(): string {
    return `${this.#notificationsCheckbox.render(true)}\n${this.#saveButton.render()}`;
  }
}
