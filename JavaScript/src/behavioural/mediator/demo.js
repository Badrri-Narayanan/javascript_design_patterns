import { Button, Fan, PowerSupplier } from './components.js';
import { FanMediator } from './fan-mediator.js';

export function main() {
  const button = new Button();
  const fan = new Fan();
  new FanMediator(button, fan, new PowerSupplier());
  button.press();
  button.press();
}

if (import.meta.main) main();
