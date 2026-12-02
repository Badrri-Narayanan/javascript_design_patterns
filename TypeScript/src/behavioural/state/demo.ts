import { Parcel } from './parcel.ts';

export function main(): void {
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
