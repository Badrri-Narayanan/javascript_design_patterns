import { Computer, type ComputerPart } from './computer-parts.ts';
import { ComputerPartDisplayVisitor } from './display-visitor.ts';

export function main(): void {
  const computer: ComputerPart = new Computer();
  computer.accept(new ComputerPartDisplayVisitor());
}

if (import.meta.main) main();
