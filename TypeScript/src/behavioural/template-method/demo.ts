import { Bicycle, Car } from './vehicles.ts';

export function main(): void {
  new Car(100).startVehicle();
  new Car(0).startVehicle();
  new Bicycle().startVehicle();
}

if (import.meta.main) main();
