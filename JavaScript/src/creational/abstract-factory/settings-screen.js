/** Client code: works with any theme factory and never names a concrete widget class. */
export class SettingsScreen {
  #saveButton;
  #notificationsCheckbox;

  constructor(factory) {
    this.#saveButton = factory.createButton('Save');
    this.#notificationsCheckbox = factory.createCheckbox('Enable notifications');
  }

  render() {
    return `${this.#notificationsCheckbox.render(true)}\n${this.#saveButton.render()}`;
  }
}
