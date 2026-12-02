import { LinkedList } from './linked-list.ts';

function printEach(list: LinkedList<string>): void {
  const it = list.getIterator();
  while (it.hasNext()) console.log(it.next());
}

export function main(): void {
  const list = new LinkedList<string>();
  list.add('India');
  list.add('Brazil');
  list.add('South Korea');
  printEach(list);
  list.pop();
  printEach(list);
  console.log(`Using the built-in protocol: ${[...list].join(', ')}`);
}

if (import.meta.main) main();
