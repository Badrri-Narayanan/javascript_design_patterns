// The colleagues know only the mediator, never each other.

export interface Mediator {
  buttonPressed(): void;
  fanTurnedOn(): void;
  fanTurnedOff(): void;
}

export class Button {
  #mediator: Mediator | undefined;

  set mediator(mediator: Mediator) {
    this.#mediator = mediator;
  }

  press(): void {
    this.#mediator?.buttonPressed();
  }
}

export class Fan {
  #mediator: Mediator | undefined;
  #on = false;

  set mediator(mediator: Mediator) {
    this.#mediator = mediator;
  }

  get isOn(): boolean {
    return this.#on;
  }

  turnOn(): void {
    this.#on = true;
    this.#mediator?.fanTurnedOn();
  }

  turnOff(): void {
    this.#on = false;
    this.#mediator?.fanTurnedOff();
  }
}

export class PowerSupplier {
  #supplying = false;

  get isSupplying(): boolean {
    return this.#supplying;
  }

  turnOn(): void {
    this.#supplying = true;
    console.log('Power supply on');
  }

  turnOff(): void {
    this.#supplying = false;
    console.log('Power supply off');
  }
}
