/** The target interface the client (ClimateMonitor) expects. */
export interface TemperatureSensor {
  readonly location: string;
  readCelsius(): number;
}

export class CelsiusSensor implements TemperatureSensor {
  readonly #location: string;
  readonly #celsius: number;

  constructor(location: string, celsius: number) {
    this.#location = location;
    this.#celsius = celsius;
  }

  get location(): string {
    return this.#location;
  }

  readCelsius(): number {
    return this.#celsius;
  }
}

/** Stands in for a third-party class whose interface we cannot change. */
export class ImportedFahrenheitThermometer {
  readonly #roomId: string;
  readonly #fahrenheit: number;

  constructor(roomId: string, fahrenheit: number) {
    this.#roomId = roomId;
    this.#fahrenheit = fahrenheit;
  }

  roomId(): string {
    return this.#roomId;
  }

  getTemperatureInFahrenheit(): number {
    return this.#fahrenheit;
  }
}

/** Wraps the imported thermometer so it looks like any other TemperatureSensor. */
export class FahrenheitThermometerAdapter implements TemperatureSensor {
  readonly #thermometer: ImportedFahrenheitThermometer;

  constructor(thermometer: ImportedFahrenheitThermometer) {
    this.#thermometer = thermometer;
  }

  get location(): string {
    return this.#thermometer.roomId();
  }

  readCelsius(): number {
    return ((this.#thermometer.getTemperatureInFahrenheit() - 32) * 5) / 9;
  }
}
