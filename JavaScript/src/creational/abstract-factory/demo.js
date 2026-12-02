import { DarkThemeFactory, LightThemeFactory } from './theme.js';
import { SettingsScreen } from './settings-screen.js';

export function main() {
  console.log('Light theme:');
  console.log(new SettingsScreen(new LightThemeFactory()).render());
  console.log('\nDark theme:');
  console.log(new SettingsScreen(new DarkThemeFactory()).render());
}

if (import.meta.main) main();
