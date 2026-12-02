import { Passenger } from './passenger.js';
import { Train } from './train.js';

export function main() {
  const priya = new Passenger('Priya', 'Korattur', 'Chennai Central');
  const arjun = new Passenger('Arjun', 'Pattabiram', 'Basin Bridge');
  const suburban = new Train([
    'Pattabiram',
    'Avadi',
    'Ambattur',
    'Korattur',
    'Perambur',
    'Basin Bridge',
    'Chennai Central',
  ]);
  suburban.registerObserver(priya);
  suburban.registerObserver(arjun);

  suburban.depart();
  while (!suburban.hasTrainReachedFinalHalt()) suburban.nextStation();
}

if (import.meta.main) main();
