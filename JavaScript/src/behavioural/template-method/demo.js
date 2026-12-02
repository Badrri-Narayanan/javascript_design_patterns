import { Bicycle, Car } from './vehicles.js';

export function main() {
  new Car(100).startVehicle();
  new Car(0).startVehicle();
  new Bicycle().startVehicle();
}

if (import.meta.main) main();
