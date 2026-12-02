import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Radio, Television } from '../../src/structural/bridge/devices.js';
import { AdvancedRemoteControl, RemoteControl } from '../../src/structural/bridge/remotes.js';

test('any remote works with any device', () => {
  for (const device of [new Television(), new Radio()]) {
    const remote = new AdvancedRemoteControl(device);
    remote.togglePower();
    remote.volumeUp();
    assert.equal(device.enabled, true);
    assert.equal(device.volume, 40);
    remote.mute();
    assert.equal(device.volume, 0);
    remote.togglePower();
    assert.equal(device.enabled, false);
  }
});

test('volume stays within bounds', () => {
  const tv = new Television();
  const remote = new RemoteControl(tv);
  for (let i = 0; i < 20; i++) remote.volumeUp();
  assert.equal(tv.volume, 100);
  for (let i = 0; i < 20; i++) remote.volumeDown();
  assert.equal(tv.volume, 0);
});

test('channels wrap according to the device', () => {
  const radio = new Radio();
  const remote = new RemoteControl(radio);
  remote.channelDown();
  assert.equal(radio.channel, 12);
  remote.channelUp();
  assert.equal(radio.channel, 1);

  const tv = new Television();
  new RemoteControl(tv).channelDown();
  assert.equal(tv.channel, 200);
});
