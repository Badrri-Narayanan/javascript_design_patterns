import { Computer } from './computer-parts.js';
import { ComputerPartDisplayVisitor } from './display-visitor.js';

export function main() {
  new Computer().accept(new ComputerPartDisplayVisitor());
}

if (import.meta.main) main();
