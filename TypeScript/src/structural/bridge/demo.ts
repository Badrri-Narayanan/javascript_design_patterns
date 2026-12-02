import { Radio, Television } from './devices.ts';
import { AdvancedRemoteControl, RemoteControl } from './remotes.ts';

export function main(): void {
  const tv = new Television();
  const basic = new RemoteControl(tv);
  basic.togglePower();
  basic.volumeUp();
  basic.channelDown();
  console.log(`Basic remote on TV:     ${tv}`);

  const radio = new Radio();
  const advanced = new AdvancedRemoteControl(radio);
  advanced.togglePower();
  advanced.goToChannel(7);
  advanced.mute();
  console.log(`Advanced remote on radio: ${radio}`);
}

if (import.meta.main) main();
