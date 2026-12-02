import type { Device } from './devices.ts';

const VOLUME_STEP = 10;

/** The abstraction side of the bridge: remotes talk to any Device through its public interface. */
export class RemoteControl {
  device: Device;

  constructor(device: Device) {
    this.device = device;
  }

  togglePower(): void {
    if (this.device.enabled) this.device.disable();
    else this.device.enable();
  }

  volumeUp(): void {
    this.device.volume += VOLUME_STEP;
  }

  volumeDown(): void {
    this.device.volume -= VOLUME_STEP;
  }

  channelUp(): void {
    this.device.channel += 1;
  }

  channelDown(): void {
    this.device.channel -= 1;
  }
}

export class AdvancedRemoteControl extends RemoteControl {
  mute(): void {
    this.device.volume = 0;
  }

  goToChannel(channel: number): void {
    this.device.channel = channel;
  }
}
