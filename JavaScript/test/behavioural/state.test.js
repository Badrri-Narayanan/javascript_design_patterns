import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { DeliveredState, OrderedState, Parcel, ShippedState } from '../../src/behavioural/state/parcel.js';

test('moves forward from ordered to shipped to delivered', () => {
  const parcel = new Parcel();
  assert.ok(parcel.state instanceof OrderedState);
  parcel.nextState();
  assert.ok(parcel.state instanceof ShippedState);
  parcel.nextState();
  assert.ok(parcel.state instanceof DeliveredState);
  capture(() => parcel.nextState());
  assert.ok(parcel.state instanceof DeliveredState);
});

test('moves backwards and stops at ordered', () => {
  const parcel = new Parcel();
  parcel.nextState();
  parcel.nextState();
  parcel.previousState();
  assert.ok(parcel.state instanceof ShippedState);
  parcel.previousState();
  capture(() => parcel.previousState());
  assert.ok(parcel.state instanceof OrderedState);
});
