import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cardamom, Coffee, Milk, Sugar, Tea, type Beverage } from '../../src/structural/decorator/beverages.ts';

test('plain beverage has its base price', () => {
  assert.equal(new Tea().description, 'Tea');
  assert.equal(new Tea().costInRupees, 20);
});

test('decorators stack description and cost', () => {
  const masalaChai: Beverage = new Cardamom(new Sugar(new Milk(new Tea())));
  assert.equal(masalaChai.description, 'Tea, milk, sugar, cardamom');
  assert.equal(masalaChai.costInRupees, 20 + 10 + 5 + 8);
});

test('the same decorator can be applied more than once', () => {
  const doubleSugarCoffee: Beverage = new Sugar(new Sugar(new Coffee()));
  assert.equal(doubleSugarCoffee.description, 'Filter coffee, sugar, sugar');
  assert.equal(doubleSugarCoffee.costInRupees, 40);
});
