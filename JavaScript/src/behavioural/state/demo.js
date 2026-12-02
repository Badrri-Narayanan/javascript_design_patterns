import { Parcel } from './parcel.js';

export function main() {
  const laptop = new Parcel();
  console.log('Thanks for ordering a new laptop');
  laptop.printStatus();
  laptop.nextState();
  laptop.printStatus();
  laptop.nextState();
  laptop.printStatus();
  laptop.nextState();
}

if (import.meta.main) main();
