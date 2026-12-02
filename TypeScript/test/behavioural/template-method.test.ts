import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { Bicycle, Car, type Vehicle } from '../../src/behavioural/template-method/vehicles.ts';

const start = (vehicle: Vehicle) => capture(() => vehicle.startVehicle());

test('car with fuel runs every step', () => {
  assert.equal(start(new Car(10)), 'Inserting key into the ignition\nCar engine started!');
});

test('car without fuel stops at the first step', () => {
  assert.equal(start(new Car(0)), 'Unable to start');
});

test('bicycle supplies its own steps', () => {
  assert.equal(start(new Bicycle()), 'Unlocking safety lock\nBicycle is now ready to start pedalling!!');
});
