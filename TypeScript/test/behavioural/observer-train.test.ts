import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { Passenger } from '../../src/behavioural/observer/train/passenger.ts';
import { Train } from '../../src/behavioural/observer/train/train.ts';

test('every passenger alighting at the same station is notified', () => {
  const train = new Train(['A', 'B', 'C']);
  train.registerObserver(new Passenger('Asha', 'A', 'C'));
  train.registerObserver(new Passenger('Ravi', 'A', 'C'));
  const output = capture(() => {
    train.nextStation();
    train.nextStation();
  });
  assert.match(output, /Asha getting off the train/);
  assert.match(output, /Ravi getting off the train/);
});

test('passenger boarding at the first station is notified on departure', () => {
  const train = new Train(['A', 'B']);
  train.registerObserver(new Passenger('Asha', 'A', 'B'));
  assert.match(
    capture(() => train.depart()),
    /Asha getting into the train/,
  );
});

test('observers are not notified again once the train has stopped', (t) => {
  t.mock.method(console, 'error', () => {});
  const train = new Train(['A', 'B']);
  let notifications = 0;
  train.registerObserver({ notifyChange: () => notifications++ });
  capture(() => {
    train.nextStation();
    train.nextStation();
    train.nextStation();
  });
  assert.equal(notifications, 1);
  assert.equal(train.currentStation, 'B');
});

test('a route needs at least two stations', () => {
  assert.throws(() => new Train(['A']), /at least two stations/);
});
