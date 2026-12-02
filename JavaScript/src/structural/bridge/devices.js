// The implementation side of the bridge. A Device exposes name, enabled, volume and channel.

const MAX_VOLUME = 100;

export class AbstractDevice {
  #enabled = false;
  #volume = 30;
  #channel = 1;

  constructor() {
    if (new.target === AbstractDevice) throw new TypeError('AbstractDevice is abstract');
  }

  get name() {
    throw new Error(`${this.constructor.name} must define name`);
  }

  get channelCount() {
    throw new Error(`${this.constructor.name} must define channelCount`);
  }

  get enabled() {
    return this.#enabled;
  }

  enable() {
    this.#enabled = true;
  }

  disable() {
    this.#enabled = false;
  }

  get volume() {
    return this.#volume;
  }

  set volume(volume) {
    this.#volume = Math.max(0, Math.min(MAX_VOLUME, volume));
  }

  get channel() {
    return this.#channel;
  }

  /** Channels wrap around: below 1 goes to the last channel, past the last goes back to 1. */
  set channel(channel) {
    const count = this.channelCount;
    this.#channel = ((((channel - 1) % count) + count) % count) + 1;
  }

  toString() {
    return this.#enabled
      ? `${this.name} [on, volume ${this.#volume}, channel ${this.#channel}]`
      : `${this.name} [off]`;
  }
}

export class Television extends AbstractDevice {
  get name() {
    return 'Television';
  }

  get channelCount() {
    return 200;
  }
}

export class Radio extends AbstractDevice {
  get name() {
    return 'Radio';
  }

  get channelCount() {
    return 12;
  }
}
