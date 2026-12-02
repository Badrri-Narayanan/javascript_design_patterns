export class ClimateMonitor {
  #sensors;

  constructor(sensors) {
    this.#sensors = [...sensors];
  }

  averageCelsius() {
    if (this.#sensors.length === 0) return NaN;
    return this.#sensors.reduce((sum, sensor) => sum + sensor.readCelsius(), 0) / this.#sensors.length;
  }

  printReport() {
    for (const sensor of this.#sensors) {
      console.log(`${sensor.location.padEnd(12)} ${sensor.readCelsius().toFixed(1)} °C`);
    }
    console.log(`${'Average'.padEnd(12)} ${this.averageCelsius().toFixed(1)} °C`);
  }
}
