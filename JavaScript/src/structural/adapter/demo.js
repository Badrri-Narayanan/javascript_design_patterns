import { CelsiusSensor, FahrenheitThermometerAdapter, ImportedFahrenheitThermometer } from './sensors.js';
import { ClimateMonitor } from './climate-monitor.js';

export function main() {
  const serverRoom = new ImportedFahrenheitThermometer('Server room', 68);
  const monitor = new ClimateMonitor([
    new CelsiusSensor('Living room', 26.5),
    new CelsiusSensor('Kitchen', 29),
    new FahrenheitThermometerAdapter(serverRoom),
  ]);
  monitor.printReport();
}

if (import.meta.main) main();
