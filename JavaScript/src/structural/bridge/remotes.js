// The abstraction side of the bridge: remotes talk to any Device through its public interface.

const VOLUME_STEP = 10;

export class RemoteControl {
  device;

  constructor(device) {
    this.device = device;
  }

  togglePower() {
    if (this.device.enabled) this.device.disable();
    else this.device.enable();
  }

  volumeUp() {
    this.device.volume += VOLUME_STEP;
  }

  volumeDown() {
    this.device.volume -= VOLUME_STEP;
  }

  channelUp() {
    this.device.channel += 1;
  }

  channelDown() {
    this.device.channel -= 1;
  }
}

export class AdvancedRemoteControl extends RemoteControl {
  mute() {
    this.device.volume = 0;
  }

  goToChannel(channel) {
    this.device.channel = channel;
  }
}
