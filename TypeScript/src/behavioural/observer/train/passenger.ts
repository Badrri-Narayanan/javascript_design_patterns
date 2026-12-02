import type { Train, TrainObserver } from './train.ts';

export class Passenger implements TrainObserver {
  readonly #name: string;
  readonly #origin: string;
  readonly #destination: string;

  constructor(name: string, origin: string, destination: string) {
    this.#name = name;
    this.#origin = origin;
    this.#destination = destination;
  }

  notifyChange(train: Train): void {
    if (train.currentStation === this.#origin) {
      console.log(`${this.#name} getting into the train`);
    } else if (train.currentStation === this.#destination) {
      train.deregisterObserver(this);
      console.log(`${this.#name} getting off the train`);
    }
  }
}
