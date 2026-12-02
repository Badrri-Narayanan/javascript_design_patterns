import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { Button, Fan, PowerSupplier } from '../../src/behavioural/mediator/components.js';
import { FanMediator } from '../../src/behavioural/mediator/fan-mediator.js';

test('pressing the button toggles fan and power through the mediator', () => {
  const button = new Button();
  const fan = new Fan();
  const power = new PowerSupplier();
  new FanMediator(button, fan, power);

  capture(() => button.press());
  assert.equal(fan.isOn, true);
  assert.equal(power.isSupplying, true);

  capture(() => button.press());
  assert.equal(fan.isOn, false);
  assert.equal(power.isSupplying, false);
});
