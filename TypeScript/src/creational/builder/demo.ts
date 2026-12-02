import { Crust, Pizza, Size } from './pizza.ts';

export function main(): void {
  console.log(String(Pizza.builder(Size.SMALL).build()));

  const loaded = Pizza.builder(Size.LARGE)
    .withCrust(Crust.CHEESE_BURST)
    .topping('paneer')
    .topping('capsicum')
    .topping('onion')
    .withExtraCheese()
    .build();
  console.log(String(loaded));

  try {
    Pizza.builder(Size.SMALL).withCrust(Crust.CHEESE_BURST).build();
  } catch (error) {
    console.log(`Rejected: ${(error as Error).message}`);
  }
}

if (import.meta.main) main();
