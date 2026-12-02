import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CelsiusSensor,
  FahrenheitThermometerAdapter,
  ImportedFahrenheitThermometer,
} from '../../src/structural/adapter/sensors.js';
import { ClimateMonitor } from '../../src/structural/adapter/climate-monitor.js';

const adapt = (room, fahrenheit) => new FahrenheitThermometerAdapter(new ImportedFahrenheitThermometer(room, fahrenheit));

test('converts readings to Celsius', () => {
  assert.ok(Math.abs(adapt('Freezer', 32).readCelsius() - 0) < 1e-9);
  assert.ok(Math.abs(adapt('Kettle', 212).readCelsius() - 100) < 1e-9);
});

test('exposes the adaptee room as location', () => {
  assert.equal(adapt('Lab', 50).location, 'Lab');
});

test('client treats adapted and native sensors alike', () => {
  const monitor = new ClimateMonitor([new CelsiusSensor('Hall', 20), adapt('Attic', 86)]);
  assert.ok(Math.abs(monitor.averageCelsius() - 25) < 1e-9);
});
