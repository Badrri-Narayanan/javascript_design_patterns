export class ShippingService {
  #nextTrackingNumber = 1001;

  schedule(sku: string, quantity: number, address: string): string {
    const trackingId = `TRK-${this.#nextTrackingNumber++}`;
    console.log(`Shipping: ${quantity} x ${sku} to ${address} (${trackingId})`);
    return trackingId;
  }
}
