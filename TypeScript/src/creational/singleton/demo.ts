import { AppConfiguration } from './app-configuration.ts';

export function main(): void {
  AppConfiguration.getInstance().set('log.level', 'DEBUG');
  const elsewhere = AppConfiguration.getInstance();
  console.log(`log.level seen elsewhere: ${elsewhere.get('log.level') ?? 'unset'}`);
  console.log(`Same instance: ${elsewhere === AppConfiguration.getInstance()}`);
}

if (import.meta.main) main();
