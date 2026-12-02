export class Passenger {
  #name;
  #origin;
  #destination;

  constructor(name, origin, destination) {
    this.#name = name;
    this.#origin = origin;
    this.#destination = destination;
  }

  notifyChange(train) {
    if (train.currentStation === this.#origin) {
      console.log(`${this.#name} getting into the train`);
    } else if (train.currentStation === this.#destination) {
      train.deregisterObserver(this);
      console.log(`${this.#name} getting off the train`);
    }
  }
}
