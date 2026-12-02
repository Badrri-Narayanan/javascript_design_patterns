import { Forest } from './trees.ts';

/** Small seeded PRNG (mulberry32) so the demo prints the same forest every run. */
function mulberry32(seed: number): (bound: number) => number {
  let a = seed >>> 0;
  return (bound) => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * bound);
  };
}

export function main(): void {
  const species = [
    ['Neem', 'dark green', 'rough bark'],
    ['Coconut palm', 'light green', 'ringed trunk'],
    ['Gulmohar', 'flame red', 'smooth bark'],
  ] as const;
  const forest = new Forest();
  const nextInt = mulberry32(42);
  for (let i = 0; i < 10_000; i++) {
    const [name, color, texture] = species[nextInt(species.length)]!;
    forest.plantTree(nextInt(1_000), nextInt(1_000), name, color, texture);
  }

  forest.draw(3).forEach((line) => console.log(line));
  console.log('...');
  console.log(`${forest.treeCount()} trees share ${forest.treeTypeCount()} TreeType objects`);
}

if (import.meta.main) main();
