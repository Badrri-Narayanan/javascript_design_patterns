// A TrainObserver is any object with notifyChange(train).

export class Train {
  #route;
  #observers = [];
  #currentStationIndex = 0;

  constructor(route) {
    if (route.length < 2) throw new Error('A route needs at least two stations');
    this.#route = [...route];
  }

  notifyChange() {
    // Iterate over a copy: passengers deregister themselves while being notified.
    for (const observer of [...this.#observers]) observer.notifyChange(this);
  }

  depart() {
    console.log(`Train departing from ${this.currentStation}`);
    this.notifyChange();
  }

  nextStation() {
    if (this.hasTrainReachedFinalHalt()) {
      console.error('Train has reached final station');
      return;
    }
    const from = this.currentStation;
    this.#currentStationIndex++;
    console.log(`Train going from ${from} to ${this.currentStation}`);
    this.notifyChange();
  }

  hasTrainReachedFinalHalt() {
    return this.#currentStationIndex === this.#route.length - 1;
  }

  registerObserver(observer) {
    this.#observers.push(observer);
  }

  deregisterObserver(observer) {
    const index = this.#observers.indexOf(observer);
    if (index !== -1) this.#observers.splice(index, 1);
  }

  get currentStation() {
    return this.#route[this.#currentStationIndex];
  }
}
