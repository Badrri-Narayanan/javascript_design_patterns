import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Crust, Pizza, Size } from '../../src/creational/builder/pizza.js';

test('defaults to a regular crust with no toppings', () => {
  const pizza = Pizza.builder(Size.SMALL).build();
  assert.equal(pizza.crust, Crust.REGULAR);
  assert.deepEqual(pizza.toppings, []);
  assert.equal(pizza.hasExtraCheese, false);
  assert.equal(String(pizza), 'SMALL REGULAR crust pizza with no toppings');
});

test('collects every step of the build', () => {
  const pizza = Pizza.builder(Size.LARGE).withCrust(Crust.THIN).topping('onion').topping('corn').withExtraCheese().build();
  assert.equal(String(pizza), 'LARGE THIN crust pizza with onion, corn and extra cheese');
});

test('built pizzas are immutable', () => {
  const builder = Pizza.builder(Size.MEDIUM).topping('olive');
  const pizza = builder.build();
  builder.topping('corn');
  assert.deepEqual(pizza.toppings, ['olive']);
  assert.throws(() => pizza.toppings.push('corn'), TypeError);
});

test('rejects more than five toppings', () => {
  const builder = Pizza.builder(Size.LARGE);
  for (const t of ['a', 'b', 'c', 'd', 'e', 'f']) builder.topping(t);
  assert.throws(() => builder.build(), /at most 5 toppings/);
});

test('rejects a small cheese burst pizza', () => {
  assert.throws(() => Pizza.builder(Size.SMALL).withCrust(Crust.CHEESE_BURST).build(), /not available for small/);
});

test('rejects an unknown size', () => {
  assert.throws(() => Pizza.builder('HUGE'), TypeError);
});
