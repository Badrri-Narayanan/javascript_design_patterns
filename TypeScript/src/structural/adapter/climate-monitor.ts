import type { TemperatureSensor } from './sensors.ts';

export class ClimateMonitor {
  readonly #sensors: readonly TemperatureSensor[];

  constructor(sensors: readonly TemperatureSensor[]) {
    this.#sensors = [...sensors];
  }

  averageCelsius(): number {
    if (this.#sensors.length === 0) return Number.NaN;
    return this.#sensors.reduce((sum, sensor) => sum + sensor.readCelsius(), 0) / this.#sensors.length;
  }

  printReport(): void {
    for (const sensor of this.#sensors) {
      console.log(`${sensor.location.padEnd(12)} ${sensor.readCelsius().toFixed(1)} °C`);
    }
    console.log(`${'Average'.padEnd(12)} ${this.averageCelsius().toFixed(1)} °C`);
  }
}
