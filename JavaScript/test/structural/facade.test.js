import { beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { capture } from '../capture.js';
import { Inventory } from '../../src/structural/facade/inventory.js';
import { OrderFacade } from '../../src/structural/facade/order-facade.js';
import { PaymentGateway } from '../../src/structural/facade/payment-gateway.js';
import { ShippingService } from '../../src/structural/facade/shipping-service.js';

let inventory;
let facade;

beforeEach(() => {
  inventory = new Inventory();
  inventory.addProduct('PEN', 20, 5);
  facade = new OrderFacade(inventory, new PaymentGateway(), new ShippingService());
});

const order = (quantity, card) => {
  let result;
  capture(() => (result = facade.placeOrder('PEN', quantity, card, 'Chennai')));
  return result;
};

test('successful order reserves stock and ships', () => {
  assert.deepEqual(order(2, '4111111111111111'), { successful: true, message: 'Order placed, tracking TRK-1001' });
  assert.equal(inventory.stockOf('PEN'), 3);
});

test('declined payment releases the reserved stock', () => {
  assert.deepEqual(order(2, '4111111111110000'), { successful: false, message: 'Payment declined' });
  assert.equal(inventory.stockOf('PEN'), 5);
});

test('insufficient stock fails without charging', () => {
  assert.equal(capture(() => facade.placeOrder('PEN', 9, '4111111111111111', 'Chennai')), '');
  assert.equal(inventory.stockOf('PEN'), 5);
});
