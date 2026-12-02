import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ClimateMonitor } from '../../src/structural/adapter/climate-monitor.ts';
import {
  CelsiusSensor,
  FahrenheitThermometerAdapter,
  ImportedFahrenheitThermometer,
  type TemperatureSensor,
} from '../../src/structural/adapter/sensors.ts';

const close = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);

test('converts readings to celsius', () => {
  const freezing: TemperatureSensor = new FahrenheitThermometerAdapter(new ImportedFahrenheitThermometer('Freezer', 32));
  const boiling: TemperatureSensor = new FahrenheitThermometerAdapter(new ImportedFahrenheitThermometer('Kettle', 212));
  close(freezing.readCelsius(), 0);
  close(boiling.readCelsius(), 100);
});

test('exposes the adaptee room as location', () => {
  const sensor = new FahrenheitThermometerAdapter(new ImportedFahrenheitThermometer('Lab', 50));
  assert.equal(sensor.location, 'Lab');
});

test('client treats adapted and native sensors alike', () => {
  const monitor = new ClimateMonitor([
    new CelsiusSensor('Hall', 20),
    new FahrenheitThermometerAdapter(new ImportedFahrenheitThermometer('Attic', 86)),
  ]);
  close(monitor.averageCelsius(), 25);
});
