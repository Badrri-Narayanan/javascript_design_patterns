export class ShippingService {
  #nextTrackingNumber = 1001;

  schedule(sku, quantity, address) {
    const trackingId = `TRK-${this.#nextTrackingNumber++}`;
    console.log(`Shipping: ${quantity} x ${sku} to ${address} (${trackingId})`);
    return trackingId;
  }
}
