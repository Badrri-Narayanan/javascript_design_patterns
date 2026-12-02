export class AppConfiguration {
  static #instance: AppConfiguration | undefined;
  readonly #settings = new Map<string, string>();

  private constructor() {
    this.#settings.set('app.name', 'Design Patterns Catalog');
    this.#settings.set('log.level', 'INFO');
  }

  /**
   * Created lazily on first access. JavaScript runs on a single thread, so no locking is needed
   * (an ES module on its own is already a singleton; the class form shows the classic pattern).
   */
  static getInstance(): AppConfiguration {
    AppConfiguration.#instance ??= new AppConfiguration();
    return AppConfiguration.#instance;
  }

  get(key: string): string | undefined {
    return this.#settings.get(key);
  }

  set(key: string, value: string): void {
    this.#settings.set(key, value);
  }

  toString(): string {
    const entries = [...this.#settings].map(([key, value]) => `${key}=${value}`);
    return `AppConfiguration{${entries.join(', ')}}`;
  }
}
