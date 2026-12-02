import type { Button, Fan, Mediator, PowerSupplier } from './components.ts';

/** Owns the rules of how the button, fan and power supply interact. */
export class FanMediator implements Mediator {
  readonly #fan: Fan;
  readonly #powerSupplier: PowerSupplier;

  constructor(button: Button, fan: Fan, powerSupplier: PowerSupplier) {
    this.#fan = fan;
    this.#powerSupplier = powerSupplier;
    button.mediator = this;
    fan.mediator = this;
  }

  buttonPressed(): void {
    if (this.#fan.isOn) this.#fan.turnOff();
    else this.#fan.turnOn();
  }

  fanTurnedOn(): void {
    this.#powerSupplier.turnOn();
  }

  fanTurnedOff(): void {
    this.#powerSupplier.turnOff();
  }
}
