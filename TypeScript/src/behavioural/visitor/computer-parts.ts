// TypeScript has no method overloading on parameter type, so each part calls the visitor method named after it
// (double dispatch).

export interface ComputerPartVisitor {
  visitComputer(computer: Computer): void;
  visitMouse(mouse: Mouse): void;
  visitKeyboard(keyboard: Keyboard): void;
  visitMonitor(monitor: Monitor): void;
  visitCpu(cpu: Cpu): void;
}

export interface ComputerPart {
  accept(visitor: ComputerPartVisitor): void;
}

export class Mouse implements ComputerPart {
  accept(visitor: ComputerPartVisitor): void {
    visitor.visitMouse(this);
  }
}

export class Keyboard implements ComputerPart {
  accept(visitor: ComputerPartVisitor): void {
    visitor.visitKeyboard(this);
  }
}

export class Monitor implements ComputerPart {
  accept(visitor: ComputerPartVisitor): void {
    visitor.visitMonitor(this);
  }
}

export class Cpu implements ComputerPart {
  accept(visitor: ComputerPartVisitor): void {
    visitor.visitCpu(this);
  }
}

export class Computer implements ComputerPart {
  parts: ComputerPart[] = [new Mouse(), new Keyboard(), new Monitor(), new Cpu()];

  accept(visitor: ComputerPartVisitor): void {
    visitor.visitComputer(this);
    for (const part of this.parts) part.accept(visitor);
  }
}
