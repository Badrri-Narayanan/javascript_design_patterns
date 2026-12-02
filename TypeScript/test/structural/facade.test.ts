import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.ts';
import { Inventory } from '../../src/structural/facade/inventory.ts';
import { OrderFacade, type OrderResult } from '../../src/structural/facade/order-facade.ts';
import { PaymentGateway } from '../../src/structural/facade/payment-gateway.ts';
import { ShippingService } from '../../src/structural/facade/shipping-service.ts';

let inventory: Inventory;
let facade: OrderFacade;

beforeEach(() => {
  inventory = new Inventory();
  inventory.addProduct('PEN', 20, 5);
  facade = new OrderFacade(inventory, new PaymentGateway(), new ShippingService());
});

function order(quantity: number, card: string): OrderResult {
  let result: OrderResult | undefined;
  capture(() => {
    result = facade.placeOrder('PEN', quantity, card, 'Chennai');
  });
  return result!;
}

test('successful order reserves stock and ships', () => {
  const result = order(2, '4111111111111111');
  assert.equal(result.successful, true);
  assert.equal(result.message, 'Order placed, tracking TRK-1001');
  assert.equal(inventory.stockOf('PEN'), 3);
});

test('declined payment releases the reserved stock', () => {
  const result = order(2, '4111111111110000');
  assert.equal(result.successful, false);
  assert.equal(result.message, 'Payment declined');
  assert.equal(inventory.stockOf('PEN'), 5);
});

test('insufficient stock fails without charging', () => {
  const output = capture(() => facade.placeOrder('PEN', 9, '4111111111111111', 'Chennai'));
  assert.equal(output, '');
  assert.equal(inventory.stockOf('PEN'), 5);
});
