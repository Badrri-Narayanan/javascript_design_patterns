// The target interface the client expects: { location, readCelsius() }.

export class CelsiusSensor {
  #location;
  #celsius;

  constructor(location, celsius) {
    this.#location = location;
    this.#celsius = celsius;
  }

  get location() {
    return this.#location;
  }

  readCelsius() {
    return this.#celsius;
  }
}

/** Stands in for a third-party class whose interface we cannot change. */
export class ImportedFahrenheitThermometer {
  #roomId;
  #fahrenheit;

  constructor(roomId, fahrenheit) {
    this.#roomId = roomId;
    this.#fahrenheit = fahrenheit;
  }

  roomId() {
    return this.#roomId;
  }

  getTemperatureInFahrenheit() {
    return this.#fahrenheit;
  }
}

/** Wraps the imported thermometer so it looks like any other TemperatureSensor. */
export class FahrenheitThermometerAdapter {
  #thermometer;

  constructor(thermometer) {
    this.#thermometer = thermometer;
  }

  get location() {
    return this.#thermometer.roomId();
  }

  readCelsius() {
    return ((this.#thermometer.getTemperatureInFahrenheit() - 32) * 5) / 9;
  }
}
