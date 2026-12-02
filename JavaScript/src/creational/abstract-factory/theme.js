// JavaScript has no interfaces: a ThemeFactory is any object with createButton(label) and createCheckbox(label),
// a Button has render(), and a Checkbox has render(checked).

export class LightButton {
  #label;
  constructor(label) {
    this.#label = label;
  }
  render() {
    return `[ ${this.#label} ]`;
  }
}

export class LightCheckbox {
  #label;
  constructor(label) {
    this.#label = label;
  }
  render(checked) {
    return `${checked ? '[x] ' : '[ ] '}${this.#label}`;
  }
}

export class DarkButton {
  #label;
  constructor(label) {
    this.#label = label;
  }
  render() {
    return `<< ${this.#label} >>`;
  }
}

export class DarkCheckbox {
  #label;
  constructor(label) {
    this.#label = label;
  }
  render(checked) {
    return `${checked ? '(*) ' : '( ) '}${this.#label}`;
  }
}

export class LightThemeFactory {
  createButton(label) {
    return new LightButton(label);
  }
  createCheckbox(label) {
    return new LightCheckbox(label);
  }
}

export class DarkThemeFactory {
  createButton(label) {
    return new DarkButton(label);
  }
  createCheckbox(label) {
    return new DarkCheckbox(label);
  }
}
