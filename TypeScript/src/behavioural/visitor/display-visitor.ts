import type { ComputerPartVisitor } from './computer-parts.ts';

/** A new operation over the parts, added without changing any part class. */
export class ComputerPartDisplayVisitor implements ComputerPartVisitor {
  visitComputer(): void {
    console.log('computer');
  }

  visitMouse(): void {
    console.log('mouse');
  }

  visitKeyboard(): void {
    console.log('keyboard');
  }

  visitMonitor(): void {
    console.log('monitor');
  }

  visitCpu(): void {
    console.log('cpu');
  }
}
