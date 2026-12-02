import { SettingsScreen } from './settings-screen.ts';
import { DarkThemeFactory, LightThemeFactory } from './theme.ts';

export function main(): void {
  console.log('Light theme:');
  console.log(new SettingsScreen(new LightThemeFactory()).render());
  console.log('\nDark theme:');
  console.log(new SettingsScreen(new DarkThemeFactory()).render());
}

if (import.meta.main) main();
