import { Cardamom, Coffee, ExtraShot, Milk, Sugar, Tea } from './beverages.js';

export function main() {
  const orders = [
    new Tea(),
    new Cardamom(new Sugar(new Milk(new Tea()))),
    new ExtraShot(new Milk(new Coffee())),
    new Sugar(new Sugar(new Coffee())),
  ];
  for (const beverage of orders) {
    console.log(`${beverage.description.padEnd(40)} Rs. ${beverage.costInRupees}`);
  }
}

if (import.meta.main) main();
