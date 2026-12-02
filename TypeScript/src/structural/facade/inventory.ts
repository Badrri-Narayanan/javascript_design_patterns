export class Inventory {
  readonly #stock = new Map<string, number>();
  readonly #prices = new Map<string, number>();

  addProduct(sku: string, priceInRupees: number, quantity: number): void {
    this.#prices.set(sku, priceInRupees);
    this.#stock.set(sku, this.stockOf(sku) + quantity);
  }

  isAvailable(sku: string, quantity: number): boolean {
    return this.stockOf(sku) >= quantity;
  }

  priceOf(sku: string): number {
    const price = this.#prices.get(sku);
    if (price === undefined) throw new Error(`Unknown product: ${sku}`);
    return price;
  }

  reserve(sku: string, quantity: number): void {
    if (!this.isAvailable(sku, quantity)) throw new Error(`Not enough stock for ${sku}`);
    this.#stock.set(sku, this.stockOf(sku) - quantity);
    console.log(`Inventory: reserved ${quantity} x ${sku}`);
  }

  release(sku: string, quantity: number): void {
    this.#stock.set(sku, this.stockOf(sku) + quantity);
    console.log(`Inventory: released ${quantity} x ${sku}`);
  }

  stockOf(sku: string): number {
    return this.#stock.get(sku) ?? 0;
  }
}
