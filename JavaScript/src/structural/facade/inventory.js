export class Inventory {
  #stock = new Map();
  #prices = new Map();

  addProduct(sku, priceInRupees, quantity) {
    this.#prices.set(sku, priceInRupees);
    this.#stock.set(sku, this.stockOf(sku) + quantity);
  }

  isAvailable(sku, quantity) {
    return this.stockOf(sku) >= quantity;
  }

  priceOf(sku) {
    const price = this.#prices.get(sku);
    if (price === undefined) throw new Error(`Unknown product: ${sku}`);
    return price;
  }

  reserve(sku, quantity) {
    if (!this.isAvailable(sku, quantity)) throw new Error(`Not enough stock for ${sku}`);
    this.#stock.set(sku, this.stockOf(sku) - quantity);
    console.log(`Inventory: reserved ${quantity} x ${sku}`);
  }

  release(sku, quantity) {
    this.#stock.set(sku, this.stockOf(sku) + quantity);
    console.log(`Inventory: released ${quantity} x ${sku}`);
  }

  stockOf(sku) {
    return this.#stock.get(sku) ?? 0;
  }
}
