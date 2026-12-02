/** One placeOrder() call hides the inventory, payment and shipping choreography. Returns { successful, message }. */
export class OrderFacade {
  #inventory;
  #payments;
  #shipping;

  constructor(inventory, payments, shipping) {
    this.#inventory = inventory;
    this.#payments = payments;
    this.#shipping = shipping;
  }

  placeOrder(sku, quantity, cardNumber, address) {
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
