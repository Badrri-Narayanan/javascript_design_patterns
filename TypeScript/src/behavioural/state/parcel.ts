export interface PackageState {
  next(parcel: Parcel): void;
  prev(parcel: Parcel): void;
  printStatus(): void;
}

export class OrderedState implements PackageState {
  next(parcel: Parcel): void {
    parcel.state = new ShippedState();
  }

  prev(): void {
    console.log('The parcel is in its root state.');
  }

  printStatus(): void {
    console.log('The order has been placed.');
  }
}

export class ShippedState implements PackageState {
  next(parcel: Parcel): void {
    parcel.state = new DeliveredState();
  }

  prev(parcel: Parcel): void {
    parcel.state = new OrderedState();
  }

  printStatus(): void {
    console.log('The parcel has been shipped and is on its way.');
  }
}

export class DeliveredState implements PackageState {
  next(): void {
    console.log('The parcel has already been delivered.');
  }

  prev(parcel: Parcel): void {
    parcel.state = new ShippedState();
  }

  printStatus(): void {
    console.log('The parcel has been delivered to the customer.');
  }
}

/** The context: delegates every state-dependent call to its current state object. */
export class Parcel {
  state: PackageState = new OrderedState();

  previousState(): void {
    this.state.prev(this);
  }

  nextState(): void {
    this.state.next(this);
  }

  printStatus(): void {
    this.state.printStatus();
  }
}
