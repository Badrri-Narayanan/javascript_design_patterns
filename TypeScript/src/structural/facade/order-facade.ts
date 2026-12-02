import type { Inventory } from './inventory.ts';
import type { PaymentGateway } from './payment-gateway.ts';
import type { ShippingService } from './shipping-service.ts';

export interface OrderResult {
  readonly successful: boolean;
  readonly message: string;
}

/** One call for the client; the facade coordinates the inventory, payment and shipping subsystems. */
export class OrderFacade {
  readonly #inventory: Inventory;
  readonly #payments: PaymentGateway;
  readonly #shipping: ShippingService;

  constructor(inventory: Inventory, payments: PaymentGateway, shipping: ShippingService) {
    this.#inventory = inventory;
    this.#payments = payments;
    this.#shipping = shipping;
  }

  placeOrder(sku: string, quantity: number, cardNumber: string, address: string): OrderResult {
    if (!this.#inventory.isAvailable(sku, quantity)) return { successful: false, message: `Out of stock: ${sku}` };

    this.#inventory.reserve(sku, quantity);
    const amount = this.#inventory.priceOf(sku) * quantity;
    if (!this.#payments.charge(cardNumber, amount)) {
      this.#inventory.release(sku, quantity);
      return { successful: false, message: 'Payment declined' };
    }

    const trackingId = this.#shipping.schedule(sku, quantity, address);
    return { successful: true, message: `Order placed, tracking ${trackingId}` };
  }
}
