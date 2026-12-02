import { main as abstractFactory } from './creational/abstract-factory/demo.ts';
import { main as builder } from './creational/builder/demo.ts';
import { main as factoryMethod } from './creational/factory-method/demo.ts';
import { main as prototype } from './creational/prototype/demo.ts';
import { main as singleton } from './creational/singleton/demo.ts';
import { main as adapter } from './structural/adapter/demo.ts';
import { main as bridge } from './structural/bridge/demo.ts';
import { main as composite } from './structural/composite/demo.ts';
import { main as decorator } from './structural/decorator/demo.ts';
import { main as facade } from './structural/facade/demo.ts';
import { main as flyweight } from './structural/flyweight/demo.ts';
import { main as proxy } from './structural/proxy/demo.ts';
import { main as chainOfResponsibility } from './behavioural/chain-of-responsibility/demo.ts';
import { main as command } from './behavioural/command/demo.ts';
import { main as interpreter } from './behavioural/interpreter/demo.ts';
import { main as iterator } from './behavioural/iterator/demo.ts';
import { main as mediator } from './behavioural/mediator/demo.ts';
import { main as memento } from './behavioural/memento/demo.ts';
import { main as observerTrain } from './behavioural/observer/train/demo.ts';
import { main as observerWebsite } from './behavioural/observer/website/demo.ts';
import { main as state } from './behavioural/state/demo.ts';
import { main as strategy } from './behavioural/strategy/demo.ts';
import { main as templateMethod } from './behavioural/template-method/demo.ts';
import { main as visitor } from './behavioural/visitor/demo.ts';

export const DEMOS: ReadonlyMap<string, () => void> = new Map([
  ['abstract-factory', abstractFactory],
  ['builder', builder],
  ['factory-method', factoryMethod],
  ['prototype', prototype],
  ['singleton', singleton],
  ['adapter', adapter],
  ['bridge', bridge],
  ['composite', composite],
  ['decorator', decorator],
  ['facade', facade],
  ['flyweight', flyweight],
  ['proxy', proxy],
  ['chain-of-responsibility', chainOfResponsibility],
  ['command', command],
  ['interpreter', interpreter],
  ['iterator', iterator],
  ['mediator', mediator],
  ['memento', memento],
  ['observer-train', observerTrain],
  ['observer-website', observerWebsite],
  ['state', state],
  ['strategy', strategy],
  ['template-method', templateMethod],
  ['visitor', visitor],
]);

function run(name: string, demo: () => void): void {
  console.log(`\n===== ${name} =====`);
  demo();
}

export function main(args: readonly string[]): void {
  if (args.length === 0) {
    DEMOS.forEach((demo, name) => run(name, demo));
    return;
  }
  for (const name of args) {
    const demo = DEMOS.get(name);
    if (demo) run(name, demo);
    else console.log(`Unknown pattern '${name}'. Available: ${[...DEMOS.keys()].join(', ')}`);
  }
}

if (import.meta.main) main(process.argv.slice(2));
