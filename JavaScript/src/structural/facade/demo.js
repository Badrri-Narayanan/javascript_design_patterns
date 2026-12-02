import { Inventory } from './inventory.js';
import { OrderFacade } from './order-facade.js';
import { PaymentGateway } from './payment-gateway.js';
import { ShippingService } from './shipping-service.js';

export function main() {
  const inventory = new Inventory();
  inventory.addProduct('BOOK-42', 499, 3);
  const store = new OrderFacade(inventory, new PaymentGateway(), new ShippingService());

  console.log(store.placeOrder('BOOK-42', 2, '4111111111111111', 'Chennai').message);
  console.log();
  console.log(store.placeOrder('BOOK-42', 1, '4111111111110000', 'Madurai').message);
  console.log();
  console.log(store.placeOrder('BOOK-42', 5, '4111111111111111', 'Coimbatore').message);
}

if (import.meta.main) main();
