// The colleagues know only the mediator, never each other.

export class Button {
  #mediator;

  set mediator(mediator) {
    this.#mediator = mediator;
  }

  press() {
    this.#mediator?.buttonPressed();
  }
}

export class Fan {
  #mediator;
  #on = false;

  set mediator(mediator) {
    this.#mediator = mediator;
  }

  get isOn() {
    return this.#on;
  }

  turnOn() {
    this.#on = true;
    this.#mediator?.fanTurnedOn();
  }

  turnOff() {
    this.#on = false;
    this.#mediator?.fanTurnedOff();
  }
}

export class PowerSupplier {
  #supplying = false;

  get isSupplying() {
    return this.#supplying;
  }

  turnOn() {
    this.#supplying = true;
    console.log('Power supply on');
  }

  turnOff() {
    this.#supplying = false;
    console.log('Power supply off');
  }
}
