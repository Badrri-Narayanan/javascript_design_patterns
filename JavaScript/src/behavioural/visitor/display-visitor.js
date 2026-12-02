/** A new operation over the parts, added without changing any part class. */
export class ComputerPartDisplayVisitor {
  visitComputer() {
    console.log('computer');
  }

  visitMouse() {
    console.log('mouse');
  }

  visitKeyboard() {
    console.log('keyboard');
  }

  visitMonitor() {
    console.log('monitor');
  }

  visitCpu() {
    console.log('cpu');
  }
}
