export abstract class Vehicle {
  /** The template method: the order of the steps is fixed here, subclasses supply the steps. */
  startVehicle(): void {
    if (this.checkFuel() && this.checkIfKeyInIgnition()) this.startEngine();
    else console.log('Unable to start');
  }

  abstract checkFuel(): boolean;

  abstract checkIfKeyInIgnition(): boolean;

  abstract startEngine(): void;
}

export class Car extends Vehicle {
  readonly #remainingFuel: number;

  constructor(remainingFuel: number) {
    super();
    this.#remainingFuel = remainingFuel;
  }

  override checkFuel(): boolean {
    return this.#remainingFuel > 0;
  }

  override checkIfKeyInIgnition(): boolean {
    console.log('Inserting key into the ignition');
    return true;
  }

  override startEngine(): void {
    console.log('Car engine started!');
  }
}

export class Bicycle extends Vehicle {
  override checkFuel(): boolean {
    return true;
  }

  override checkIfKeyInIgnition(): boolean {
    console.log('Unlocking safety lock');
    return true;
  }

  override startEngine(): void {
    console.log('Bicycle is now ready to start pedalling!!');
  }
}
