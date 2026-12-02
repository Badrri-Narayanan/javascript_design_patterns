// JavaScript has no method overloading, so each part calls the visitor method named after it (double dispatch).

export class Mouse {
  accept(visitor) {
    visitor.visitMouse(this);
  }
}

export class Keyboard {
  accept(visitor) {
    visitor.visitKeyboard(this);
  }
}

export class Monitor {
  accept(visitor) {
    visitor.visitMonitor(this);
  }
}

export class Cpu {
  accept(visitor) {
    visitor.visitCpu(this);
  }
}

export class Computer {
  parts = [new Mouse(), new Keyboard(), new Monitor(), new Cpu()];

  accept(visitor) {
    visitor.visitComputer(this);
    for (const part of this.parts) part.accept(visitor);
  }
}
