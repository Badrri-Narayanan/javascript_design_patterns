export interface TrainObserver {
  notifyChange(train: Train): void;
}

export class Train {
  readonly #route: readonly string[];
  readonly #observers: TrainObserver[] = [];
  #currentStationIndex = 0;

  constructor(route: readonly string[]) {
    if (route.length < 2) throw new Error('A route needs at least two stations');
    this.#route = [...route];
  }

  notifyChange(): void {
    // Iterate over a copy: a passenger may deregister while being notified.
    for (const observer of [...this.#observers]) observer.notifyChange(this);
  }

  depart(): void {
    console.log(`Train departing from ${this.currentStation}`);
    this.notifyChange();
  }

  nextStation(): void {
    if (this.hasTrainReachedFinalHalt()) {
      console.error('Train has reached final station');
      return;
    }
    const from = this.currentStation;
    this.#currentStationIndex++;
    console.log(`Train going from ${from} to ${this.currentStation}`);
    this.notifyChange();
  }

  hasTrainReachedFinalHalt(): boolean {
    return this.#currentStationIndex === this.#route.length - 1;
  }

  registerObserver(observer: TrainObserver): void {
    this.#observers.push(observer);
  }

  deregisterObserver(observer: TrainObserver): void {
    const index = this.#observers.indexOf(observer);
    if (index !== -1) this.#observers.splice(index, 1);
  }

  get currentStation(): string {
    return this.#route[this.#currentStationIndex]!;
  }
}
