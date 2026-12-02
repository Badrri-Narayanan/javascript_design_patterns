import { Circle, Rectangle } from './shapes.ts';
import { ShapeRegistry } from './shape-registry.ts';

export function main(): void {
  const bigRedCircle = new Circle('red', 10);
  bigRedCircle.tags.push('logo');

  const registry = new ShapeRegistry();
  registry.register('logo-circle', bigRedCircle);
  registry.register('banner', new Rectangle('blue', 40, 8));

  const first = registry.create('logo-circle');
  first.moveTo(5, 5);

  const second = registry.create('logo-circle');
  second.moveTo(50, 5);
  second.color = 'green';
  second.tags.push('footer');

  console.log(`Prototype: ${bigRedCircle}`);
  console.log(`Copy 1:    ${first}`);
  console.log(`Copy 2:    ${second}`);
  console.log(`Banner:    ${registry.create('banner')}`);
}

if (import.meta.main) main();
