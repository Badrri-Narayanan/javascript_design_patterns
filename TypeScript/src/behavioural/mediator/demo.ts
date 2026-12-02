import { Button, Fan, PowerSupplier } from './components.ts';
import { FanMediator } from './fan-mediator.ts';

export function main(): void {
  const button = new Button();
  new FanMediator(button, new Fan(), new PowerSupplier());
  button.press();
  button.press();
}

if (import.meta.main) main();
