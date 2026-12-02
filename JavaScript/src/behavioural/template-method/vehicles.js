export class Vehicle {
  constructor() {
    if (new.target === Vehicle) throw new TypeError('Vehicle is abstract');
  }

  /** The template method: the order of the steps is fixed here, subclasses supply the steps. */
  startVehicle() {
    if (this.checkFuel() && this.checkIfKeyInIgnition()) this.startEngine();
    else console.log('Unable to start');
  }

  checkFuel() {
    throw new Error(`${this.constructor.name} must implement checkFuel()`);
  }

  checkIfKeyInIgnition() {
    throw new Error(`${this.constructor.name} must implement checkIfKeyInIgnition()`);
  }

  startEngine() {
    throw new Error(`${this.constructor.name} must implement startEngine()`);
  }
}

export class Car extends Vehicle {
  #remainingFuel;

  constructor(remainingFuel) {
    super();
    this.#remainingFuel = remainingFuel;
  }

  checkFuel() {
    return this.#remainingFuel > 0;
  }

  checkIfKeyInIgnition() {
    console.log('Inserting key into the ignition');
    return true;
  }

  startEngine() {
    console.log('Car engine started!');
  }
}

export class Bicycle extends Vehicle {
  checkFuel() {
    return true;
  }

  checkIfKeyInIgnition() {
    console.log('Unlocking safety lock');
    return true;
  }

  startEngine() {
    console.log('Bicycle is now ready to start pedalling!!');
  }
}
