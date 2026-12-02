/** The implementation side of the bridge. */
export interface Device {
  readonly name: string;
  readonly enabled: boolean;
  volume: number;
  channel: number;
  enable(): void;
  disable(): void;
}

const MAX_VOLUME = 100;

export abstract class AbstractDevice implements Device {
  #enabled = false;
  #volume = 30;
  #channel = 1;

  abstract get name(): string;

  abstract get channelCount(): number;

  get enabled(): boolean {
    return this.#enabled;
  }

  enable(): void {
    this.#enabled = true;
  }

  disable(): void {
    this.#enabled = false;
  }

  get volume(): number {
    return this.#volume;
  }

  set volume(volume: number) {
    this.#volume = Math.max(0, Math.min(MAX_VOLUME, volume));
  }

  get channel(): number {
    return this.#channel;
  }

  /** Channels wrap around: below 1 goes to the last channel, past the last goes back to 1. */
  set channel(channel: number) {
    const count = this.channelCount;
    this.#channel = ((((channel - 1) % count) + count) % count) + 1;
  }

  toString(): string {
    return this.#enabled
      ? `${this.name} [on, volume ${this.#volume}, channel ${this.#channel}]`
      : `${this.name} [off]`;
  }
}

export class Television extends AbstractDevice {
  override get name(): string {
    return 'Television';
  }

  override get channelCount(): number {
    return 200;
  }
}

export class Radio extends AbstractDevice {
  override get name(): string {
    return 'Radio';
  }

  override get channelCount(): number {
    return 12;
  }
}
