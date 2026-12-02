import { LinkedList } from './linked-list.js';

function printEach(list) {
  const it = list.getIterator();
  while (it.hasNext()) console.log(it.next());
}

export function main() {
  const list = new LinkedList();
  list.add('India');
  list.add('Brazil');
  list.add('South Korea');
  printEach(list);

  list.pop();
  printEach(list);

  console.log(`Using the built-in protocol: ${[...list].join(', ')}`);
}

if (import.meta.main) main();
