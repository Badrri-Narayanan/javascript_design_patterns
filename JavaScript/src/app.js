import { main as abstractFactory } from './creational/abstract-factory/demo.js';
import { main as builder } from './creational/builder/demo.js';
import { main as factoryMethod } from './creational/factory-method/demo.js';
import { main as prototype } from './creational/prototype/demo.js';
import { main as singleton } from './creational/singleton/demo.js';
import { main as adapter } from './structural/adapter/demo.js';
import { main as bridge } from './structural/bridge/demo.js';
import { main as composite } from './structural/composite/demo.js';
import { main as decorator } from './structural/decorator/demo.js';
import { main as facade } from './structural/facade/demo.js';
import { main as flyweight } from './structural/flyweight/demo.js';
import { main as proxy } from './structural/proxy/demo.js';
import { main as chainOfResponsibility } from './behavioural/chain-of-responsibility/demo.js';
import { main as command } from './behavioural/command/demo.js';
import { main as interpreter } from './behavioural/interpreter/demo.js';
import { main as iterator } from './behavioural/iterator/demo.js';
import { main as mediator } from './behavioural/mediator/demo.js';
import { main as memento } from './behavioural/memento/demo.js';
import { main as observerTrain } from './behavioural/observer/train/demo.js';
import { main as observerWebsite } from './behavioural/observer/website/demo.js';
import { main as state } from './behavioural/state/demo.js';
import { main as strategy } from './behavioural/strategy/demo.js';
import { main as templateMethod } from './behavioural/template-method/demo.js';
import { main as visitor } from './behavioural/visitor/demo.js';

export const DEMOS = new Map([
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

function run(name, demo) {
  console.log(`\n===== ${name} =====`);
  demo();
}

export function main(args = process.argv.slice(2)) {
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

if (import.meta.main) main();
