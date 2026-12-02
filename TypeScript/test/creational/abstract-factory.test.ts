import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SettingsScreen } from '../../src/creational/abstract-factory/settings-screen.ts';
import {
  DarkButton,
  DarkCheckbox,
  DarkThemeFactory,
  LightButton,
  LightCheckbox,
  LightThemeFactory,
  type ThemeFactory,
} from '../../src/creational/abstract-factory/theme.ts';

test('light factory creates only light widgets', () => {
  const factory: ThemeFactory = new LightThemeFactory();
  assert.ok(factory.createButton('OK') instanceof LightButton);
  assert.ok(factory.createCheckbox('Remember me') instanceof LightCheckbox);
});

test('dark factory creates only dark widgets', () => {
  const factory: ThemeFactory = new DarkThemeFactory();
  assert.ok(factory.createButton('OK') instanceof DarkButton);
  assert.ok(factory.createCheckbox('Remember me') instanceof DarkCheckbox);
});

test('client renders consistently with whichever family it is given', () => {
  assert.equal(new SettingsScreen(new LightThemeFactory()).render(), '[x] Enable notifications\n[ Save ]');
  assert.equal(new SettingsScreen(new DarkThemeFactory()).render(), '(*) Enable notifications\n<< Save >>');
});
