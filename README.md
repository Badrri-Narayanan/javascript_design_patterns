# Gang of Four Design Patterns in JavaScript and TypeScript

A catalogue of the 23 design patterns from *Design Patterns: Elements of Reusable Object-Oriented Software*
(Gamma, Helm, Johnson, Vlissides), each with a small runnable demo and unit tests, written twice:
once in plain modern JavaScript and once in TypeScript.

It is a port of my [Java implementation](https://github.com/Badrri-Narayanan/JavaDesignPatterns): the examples,
output and validation rules are the same, so the three versions can be read side by side.

**Beyond the 23:** [docs/beyond-gang-of-four.md](docs/beyond-gang-of-four.md) is a guide to the patterns you
are likely to meet next. It covers JavaScript-specific patterns (module, mixin, middleware, event emitter, React
hooks), more object-oriented and enterprise patterns (Null Object, Dependency Injection, Repository, Unit of
Work), architecture (MVC/MVVM, Hexagonal, Clean, CQRS, Event Sourcing), async and distributed-systems
patterns (AbortController, retry with backoff, Circuit Breaker, Saga, Outbox), functional patterns and
anti-patterns. Each one has a TypeScript example and links to the GoF patterns here that it builds on.

## Running

Requires Node.js 24 or later. There are no runtime dependencies; TypeScript is used only for type checking,
because Node runs `.ts` files directly by stripping their types.

```sh
npm install                     # installs typescript and @types/node for type checking
npm test                        # JS tests, TS type check, TS tests

npm run demo:js                 # run every JavaScript demo
npm run demo:ts                 # run every TypeScript demo
npm run demo:js -- memento      # run one (or several) by name
node JavaScript/src/creational/builder/demo.js   # each demo also runs on its own
node TypeScript/src/creational/builder/demo.ts
```

## Layout

```
JavaScript/
  src/<category>/<pattern>/   pattern code + demo.js
  src/app.js                  runs demos by name
  test/<category>/            node:test suites, one per pattern
TypeScript/
  src/ and test/              same layout, .ts files
  tsconfig.json               strict, noEmit, erasableSyntaxOnly
```

## Notes on the port

- **Interfaces.** JavaScript has none, so the JS code relies on duck typing (a comment names the expected shape);
  TypeScript uses `interface`. Java abstract classes become base classes that refuse direct construction
  in JS (`new.target`) and `abstract class` in TS.
- **Encapsulation.** Fields are ES `#private`, so they are private at runtime, not just at compile time.
  Memento uses this to keep snapshots opaque: only the originator's module can read them.
- **Enums.** TypeScript code is limited to erasable syntax so Node can run it directly, so enums are
  `as const` objects with a matching union type; JavaScript uses frozen objects.
- **Overloading.** Neither language overloads methods, so the Visitor calls `visitMouse`, `visitCpu`, and so on.
- **Built-in versions.** Some patterns are part of the language: ES modules are singletons, `Symbol.iterator`
  is the Iterator pattern, and a plain function can be a Strategy. The examples keep the classic shape and
  point out the built-in form where it fits.

## Patterns

### Creational

| Pattern | Intent | Example | Source | Demo name |
| --- | --- | --- | --- | --- |
| Abstract Factory | Create families of related objects without naming their concrete classes | Light and dark UI themes that each create a matching button and checkbox | [JS](JavaScript/src/creational/abstract-factory) · [TS](TypeScript/src/creational/abstract-factory) | `abstract-factory` |
| Builder | Separate building a complex object from its representation | Pizza assembled step by step through a fluent builder that validates the result | [JS](JavaScript/src/creational/builder) · [TS](TypeScript/src/creational/builder) | `builder` |
| Factory Method | Let subclasses decide which class to instantiate | Email, SMS and push notification services that each create their own notifier | [JS](JavaScript/src/creational/factory-method) · [TS](TypeScript/src/creational/factory-method) | `factory-method` |
| Prototype | Create new objects by copying an existing one | Shape registry that hands out deep copies of pre-configured circles and rectangles | [JS](JavaScript/src/creational/prototype) · [TS](TypeScript/src/creational/prototype) | `prototype` |
| Singleton | Ensure a class has one instance with a global access point | App-wide configuration behind a lazy `getInstance()` | [JS](JavaScript/src/creational/singleton) · [TS](TypeScript/src/creational/singleton) | `singleton` |

### Structural

| Pattern | Intent | Example | Source | Demo name |
| --- | --- | --- | --- | --- |
| Adapter | Convert one interface into another that clients expect | Third-party Fahrenheit thermometer adapted to the Celsius sensor interface a climate monitor expects | [JS](JavaScript/src/structural/adapter) · [TS](TypeScript/src/structural/adapter) | `adapter` |
| Bridge | Decouple an abstraction from its implementation | Basic and advanced remote controls that work with any device, TV or radio | [JS](JavaScript/src/structural/bridge) · [TS](TypeScript/src/structural/bridge) | `bridge` |
| Composite | Treat individual objects and groups of them uniformly | File system tree where files and directories share size, count and render operations | [JS](JavaScript/src/structural/composite) · [TS](TypeScript/src/structural/composite) | `composite` |
| Decorator | Add responsibilities to an object dynamically | Tea and coffee wrapped in milk, sugar, cardamom and extra-shot add-ons that stack price and description | [JS](JavaScript/src/structural/decorator) · [TS](TypeScript/src/structural/decorator) | `decorator` |
| Facade | Provide one simple interface to a subsystem | One `placeOrder()` call coordinating inventory, payment and shipping subsystems | [JS](JavaScript/src/structural/facade) · [TS](TypeScript/src/structural/facade) | `facade` |
| Flyweight | Share fine-grained objects to save memory | Forest of 10,000 trees sharing a handful of TreeType objects for species, colour and texture | [JS](JavaScript/src/structural/flyweight) · [TS](TypeScript/src/structural/flyweight) | `flyweight` |
| Proxy | Control access to an object through a stand-in | Image gallery whose proxies load each high-resolution image only when it is first displayed | [JS](JavaScript/src/structural/proxy) · [TS](TypeScript/src/structural/proxy) | `proxy` |

### Behavioural

| Pattern | Intent | Example | Source | Demo name |
| --- | --- | --- | --- | --- |
| Chain of Responsibility | Pass a request along a chain until a handler deals with it | Document handlers chosen by file extension | [JS](JavaScript/src/behavioural/chain-of-responsibility) · [TS](TypeScript/src/behavioural/chain-of-responsibility) | `chain-of-responsibility` |
| Command | Wrap a request in an object so it can be queued, logged or undone | Toolbar buttons that edit a document, with undo history | [JS](JavaScript/src/behavioural/command) · [TS](TypeScript/src/behavioural/command) | `command` |
| Interpreter | Represent a grammar as objects and evaluate sentences in it | Arithmetic expression tree with a postfix parser | [JS](JavaScript/src/behavioural/interpreter) · [TS](TypeScript/src/behavioural/interpreter) | `interpreter` |
| Iterator | Traverse a collection without exposing its internals | Linked list with a GoF-style iterator and the built-in `Symbol.iterator` protocol | [JS](JavaScript/src/behavioural/iterator) · [TS](TypeScript/src/behavioural/iterator) | `iterator` |
| Mediator | Centralise how a set of objects interact | Button, fan and power supply coordinated by a mediator | [JS](JavaScript/src/behavioural/mediator) · [TS](TypeScript/src/behavioural/mediator) | `mediator` |
| Memento | Capture and restore an object's state without breaking encapsulation | Text editor with undo; snapshots hide their state in `#private` fields | [JS](JavaScript/src/behavioural/memento) · [TS](TypeScript/src/behavioural/memento) | `memento` |
| Observer | Notify dependents automatically when an object changes | Passengers watching a suburban train; teams watching a website's status | [JS](JavaScript/src/behavioural/observer) · [TS](TypeScript/src/behavioural/observer) | `observer-train`, `observer-website` |
| State | Change an object's behaviour when its internal state changes | Parcel moving from ordered to shipped to delivered | [JS](JavaScript/src/behavioural/state) · [TS](TypeScript/src/behavioural/state) | `state` |
| Strategy | Make a family of algorithms interchangeable | Swappable arithmetic operations | [JS](JavaScript/src/behavioural/strategy) · [TS](TypeScript/src/behavioural/strategy) | `strategy` |
| Template Method | Fix an algorithm's skeleton and let subclasses fill in steps | Starting a car versus a bicycle | [JS](JavaScript/src/behavioural/template-method) · [TS](TypeScript/src/behavioural/template-method) | `template-method` |
| Visitor | Add operations to a class hierarchy without changing it | Display visitor over computer parts | [JS](JavaScript/src/behavioural/visitor) · [TS](TypeScript/src/behavioural/visitor) | `visitor` |

## License

[GPL-3.0](LICENSE)
