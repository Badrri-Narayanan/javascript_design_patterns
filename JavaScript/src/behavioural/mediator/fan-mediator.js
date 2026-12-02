/** Owns the rules of how the button, fan and power supply interact. */
export class FanMediator {
  #fan;
  #powerSupplier;

  constructor(button, fan, powerSupplier) {
    this.#fan = fan;
    this.#powerSupplier = powerSupplier;
    button.mediator = this;
    fan.mediator = this;
  }

  buttonPressed() {
    if (this.#fan.isOn) this.#fan.turnOff();
    else this.#fan.turnOn();
  }

  fanTurnedOn() {
    this.#powerSupplier.turnOn();
  }

  fanTurnedOff() {
    this.#powerSupplier.turnOff();
  }
}
