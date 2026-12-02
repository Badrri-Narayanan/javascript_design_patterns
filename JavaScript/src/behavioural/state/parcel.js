// Each state object decides what next() and prev() mean for the parcel.

export class OrderedState {
  next(parcel) {
    parcel.state = new ShippedState();
  }

  prev() {
    console.log('The parcel is in its root state.');
  }

  printStatus() {
    console.log('The order has been placed.');
  }
}

export class ShippedState {
  next(parcel) {
    parcel.state = new DeliveredState();
  }

  prev(parcel) {
    parcel.state = new OrderedState();
  }

  printStatus() {
    console.log('The parcel has been shipped and is on its way.');
  }
}

export class DeliveredState {
  next() {
    console.log('The parcel has already been delivered.');
  }

  prev(parcel) {
    parcel.state = new ShippedState();
  }

  printStatus() {
    console.log('The parcel has been delivered to the customer.');
  }
}

/** The context: delegates every state-dependent call to its current state object. */
export class Parcel {
  state = new OrderedState();

  previousState() {
    this.state.prev(this);
  }

  nextState() {
    this.state.next(this);
  }

  printStatus() {
    this.state.printStatus();
  }
}
