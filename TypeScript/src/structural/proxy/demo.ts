import { LazyImageProxy } from './images.ts';

export function main(): void {
  const gallery = [new LazyImageProxy('beach.png'), new LazyImageProxy('mountains.png'), new LazyImageProxy('temple.png')];
  console.log(`Gallery opened with ${gallery.length} images; nothing loaded yet.`);
  gallery[1]!.display();
  gallery[1]!.display();
  for (const image of gallery) {
    console.log(`${image.fileName} loaded: ${image.loaded}`);
  }
}

if (import.meta.main) main();
