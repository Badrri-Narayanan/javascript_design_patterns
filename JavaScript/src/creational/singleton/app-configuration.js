/**
 * An ES module is evaluated once and cached, so exporting a single object is already a singleton.
 * The class form below mirrors the classic pattern: a lazily created instance behind getInstance().
 */
export class AppConfiguration {
  static #instance;
  static #constructing = false;
  #settings = new Map([
    ['app.name', 'Design Patterns Catalog'],
    ['log.level', 'INFO'],
  ]);

  constructor() {
    if (!AppConfiguration.#constructing) throw new TypeError('Use AppConfiguration.getInstance()');
  }

  static getInstance() {
    if (!AppConfiguration.#instance) {
      AppConfiguration.#constructing = true;
      try {
        AppConfiguration.#instance = new AppConfiguration();
      } finally {
        AppConfiguration.#constructing = false;
      }
    }
    return AppConfiguration.#instance;
  }

  get(key) {
    return this.#settings.get(key);
  }

  set(key, value) {
    this.#settings.set(key, value);
  }

  toString() {
    return `AppConfiguration{${[...this.#settings].map(([k, v]) => `${k}=${v}`).join(', ')}}`;
  }
}
