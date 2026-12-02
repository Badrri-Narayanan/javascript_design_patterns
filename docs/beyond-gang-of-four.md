# Beyond the Gang of Four

The 23 GoF patterns in this repository are where most people start, but they are only part of the patterns
vocabulary. This guide covers the patterns you are likely to meet next when writing JavaScript and TypeScript:
patterns specific to the language, more object-oriented classics, enterprise and architectural patterns,
concurrency and distributed-systems patterns, functional patterns, and anti-patterns to avoid.

Every entry follows the same outline:

- **Problem:** the situation that calls for the pattern.
- **Idea:** the pattern in a sentence or two.
- **Example:** a short TypeScript sketch.
- **Use it when / watch out for:** trade-offs.
- **Related:** links to the GoF patterns in this repository it builds on or resembles.

The examples are TypeScript because types make the shape of a pattern easier to see. They are sketches,
not runnable programs: they leave out imports, and they refer to things like `db`, `api` or `User`
without defining them, so the pattern stays in focus. They also use TypeScript-only syntax such as
constructor parameter properties (`constructor(private readonly repo: Repo)`), which Node's type stripping
does not support. Compile them with `tsc` if you copy them into a project.

## Contents

1. [JavaScript and TypeScript patterns](#1-javascript-and-typescript-patterns)
   [Module and Revealing Module](#module-and-revealing-module) ·
   [Mixin](#mixin) ·
   [Middleware / Pipeline](#middleware--pipeline) ·
   [Pub/Sub and Event Emitter](#pubsub-and-event-emitter) ·
   [Higher-order functions](#higher-order-functions) ·
   [React: Hooks, HOC and Render Props](#react-hooks-higher-order-components-and-render-props)
2. [Other classic object-oriented patterns](#2-other-classic-object-oriented-patterns)
   [Null Object](#null-object) ·
   [Object Pool](#object-pool) ·
   [Dependency Injection and Service Locator](#dependency-injection-and-service-locator) ·
   [Specification](#specification) ·
   [Lazy Initialization](#lazy-initialization)
3. [Enterprise patterns](#3-enterprise-patterns)
   [Repository](#repository) ·
   [Unit of Work](#unit-of-work) ·
   [Data Mapper](#data-mapper) ·
   [Active Record](#active-record) ·
   [Data Transfer Object](#data-transfer-object-dto) ·
   [Identity Map](#identity-map)
4. [Architectural patterns](#4-architectural-patterns)
   [MVC, MVP and MVVM](#mvc-mvp-and-mvvm) ·
   [Layered](#layered-architecture) ·
   [Hexagonal](#hexagonal-architecture-ports-and-adapters) ·
   [Clean Architecture](#clean-architecture) ·
   [CQRS](#cqrs) ·
   [Event Sourcing](#event-sourcing)
5. [Concurrency and async patterns](#5-concurrency-and-async-patterns)
   [Future / Promise](#future--promise) ·
   [Producer-Consumer](#producer-consumer) ·
   [Thread Pool / Worker Pool](#thread-pool--worker-pool) ·
   [Read-Write Lock](#read-write-lock) ·
   [Active Object](#active-object) ·
   [Async iterators](#async-iterators) ·
   [Cancellation with AbortController](#cancellation-with-abortcontroller) ·
   [Retry with backoff](#retry-with-exponential-backoff)
6. [Distributed systems and microservices](#6-distributed-systems-and-microservices)
   [Circuit Breaker](#circuit-breaker) ·
   [Saga](#saga) ·
   [API Gateway](#api-gateway) ·
   [Bulkhead](#bulkhead) ·
   [Sidecar](#sidecar) ·
   [Strangler Fig](#strangler-fig) ·
   [Transactional Outbox](#transactional-outbox)
7. [Functional patterns](#7-functional-patterns)
   [Functor and Monad](#functor-and-monad) ·
   [Currying and partial application](#currying-and-partial-application) ·
   [Memoization](#memoization) ·
   [Lenses](#lenses)
8. [Anti-patterns](#8-anti-patterns)
   [God Object](#god-object) ·
   [Spaghetti Code](#spaghetti-code) ·
   [Golden Hammer](#golden-hammer) ·
   [Callback Hell](#callback-hell)
9. [Further reading](#9-further-reading)

---

## 1. JavaScript and TypeScript patterns

JavaScript has first-class functions, closures, prototypes and a single-threaded event loop. Because of
that, some patterns are more natural in JavaScript than in Java, and some GoF patterns become a single
language feature.

### Module and Revealing Module

**Problem.** Before ES2015, every script shared one global scope. Any variable could be read or overwritten
by any other script, and JavaScript had no `private` keyword.

**Idea.** An immediately invoked function creates a private scope with a closure, then returns an object
that exposes only the public parts. In the *revealing* variant, all functions are written as private
functions and the returned object just names the ones to expose.

```ts
// Revealing Module: the IIFE runs once and its locals stay private.
const counter = (() => {
  let count = 0; // private: unreachable from outside

  function increment(): number {
    return ++count;
  }
  function reset(): void {
    count = 0;
  }

  return { increment, reset }; // "reveal" the public API
})();

counter.increment(); // 1
// counter.count -> undefined
```

**Today.** ES modules (`import` / `export`) do this properly. Anything a module does not export is private
to it. A module is evaluated once and cached, so its top-level state is shared by every importer. That makes
a module a natural [Singleton](../JavaScript/src/creational/singleton). Class `#private` fields
cover the per-instance case.

```ts
// counter.ts: the ES module equivalent
let count = 0;
export const increment = () => ++count;
export const reset = () => { count = 0; };
```

**Use it when** you maintain legacy code or write a small inline script with no bundler. Otherwise use
ES modules.

**Related:** [Singleton](../JavaScript/src/creational/singleton), [Facade](../JavaScript/src/structural/facade).
A module often acts as a facade over its internals.

### Mixin

**Problem.** Several unrelated classes need the same behaviour, for example being serializable or emitting
events. A class can extend only one parent, and a deep inheritance tree just to share one method is brittle.

**Idea.** Copy the behaviour in rather than inheriting it. In TypeScript, a mixin is a function that takes a
class and returns a subclass of it with extra members, so mixins can be stacked.

```ts
type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt = new Date();
  };
}

function Activatable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    active = false;
    activate() { this.active = true; }
  };
}

class User {
  constructor(public name: string) {}
}

const SmartUser = Activatable(Timestamped(User));
const user = new SmartUser('Priya');
user.activate();
console.log(user.name, user.active, user.createdAt instanceof Date); // Priya true true
```

The simplest form, `Object.assign(Target.prototype, behaviour)`, also works but loses type information.

**Use it when** a capability cuts across a class hierarchy.
**Watch out for** name clashes between mixins, and for long chains that make it hard to see where a method
came from. Composition (an object *holding* a helper) is often clearer.

**Related:** [Decorator](../JavaScript/src/structural/decorator) adds behaviour to *objects* at runtime,
while a mixin adds it to *classes* at definition time.

### Middleware / Pipeline

**Problem.** A request has to go through several independent steps, such as logging, authentication,
parsing and rate limiting, before reaching the handler. Hard-coding the sequence couples them all together.

**Idea.** Each step is a function that receives the context and a `next` callback. It can do work before
and after calling `next()`, or stop the chain by not calling it. This is how Express, Koa and Redux
middleware work.

```ts
type Context = { path: string; user?: string; log: string[] };
type Middleware = (ctx: Context, next: () => Promise<void>) => Promise<void>;

function compose(middleware: Middleware[]) {
  return (ctx: Context) => {
    const dispatch = async (i: number): Promise<void> => {
      const fn = middleware[i];
      if (fn) await fn(ctx, () => dispatch(i + 1));
    };
    return dispatch(0);
  };
}

const logger: Middleware = async (ctx, next) => {
  ctx.log.push(`-> ${ctx.path}`);
  await next(); // everything after this runs on the way back out
  ctx.log.push(`<- ${ctx.path}`);
};

const auth: Middleware = async (ctx, next) => {
  if (!ctx.user) { ctx.log.push('401'); return; } // short-circuit: next() never runs
  await next();
};

const handler: Middleware = async (ctx) => { ctx.log.push(`hello ${ctx.user}`); };

const ctx: Context = { path: '/me', user: 'arjun', log: [] };
await compose([logger, auth, handler])(ctx);
console.log(ctx.log); // ['-> /me', 'hello arjun', '<- /me']
```

The "before and after `next()`" shape is sometimes called the *onion model*, because each middleware wraps
the ones inside it.

**Use it when** you have cross-cutting steps that should be easy to add, remove and reorder.
**Watch out for** order-dependent bugs (authentication placed after the handler) and middleware that forgets
to call `next()`.

**Related:** [Chain of Responsibility](../JavaScript/src/behavioural/chain-of-responsibility). In the classic
chain one handler takes the request and the chain stops. In middleware, every link usually does some work
and passes the request on.

### Pub/Sub and Event Emitter

**Problem.** In [Observer](../JavaScript/src/behavioural/observer), the subject holds direct references to
its observers. Sometimes the publisher should not know who listens, or even that anyone does.

**Idea.**
- **Event Emitter:** an object keeps listeners per *event name*. `on(name, fn)` subscribes and
  `emit(name, payload)` calls every listener for that name. Node's `EventEmitter` and the browser's
  `EventTarget` work this way.
- **Pub/Sub:** a separate *broker* (message bus) sits between publishers and subscribers, who share only a
  topic name. They never reference each other and can live in different processes, as with Redis pub/sub,
  Kafka or MQTT.

```ts
import { EventEmitter } from 'node:events';

type OrderEvents = { placed: [orderId: string, total: number]; cancelled: [orderId: string] };

class OrderService extends EventEmitter<OrderEvents> {
  place(orderId: string, total: number) {
    // ...persist the order...
    this.emit('placed', orderId, total);
  }
}

const orders = new OrderService();
orders.on('placed', (id, total) => console.log(`email receipt for ${id}: Rs. ${total}`));
orders.once('placed', (id) => console.log(`first order of the session: ${id}`));
orders.place('A-1', 499);
```

A minimal type-safe broker:

```ts
class Bus<Topics extends Record<string, unknown>> {
  #subs = new Map<keyof Topics, Set<(payload: any) => void>>();

  subscribe<K extends keyof Topics>(topic: K, fn: (payload: Topics[K]) => void): () => void {
    const set = this.#subs.get(topic) ?? new Set();
    set.add(fn);
    this.#subs.set(topic, set);
    return () => set.delete(fn); // returning the unsubscribe function avoids leaks
  }

  publish<K extends keyof Topics>(topic: K, payload: Topics[K]): void {
    for (const fn of this.#subs.get(topic) ?? []) fn(payload);
  }
}
```

**Use it when** components should not know about each other, for example for analytics, notifications or
cache invalidation.
**Watch out for** listener leaks (Node warns once an emitter has more than 10 listeners for one event), and
for data flow that becomes hard to trace because nothing says who reacts to an event.

**Related:** [Observer](../JavaScript/src/behavioural/observer), [Mediator](../JavaScript/src/behavioural/mediator).
A bus works like a general-purpose mediator.

### Higher-order functions

**Problem.** Many GoF patterns exist to pass behaviour around as an object. In Java that requires an
interface plus a class.

**Idea.** In JavaScript, functions are values. A *higher-order function* takes a function, returns one,
or both. Several GoF patterns become one-liners this way:

| GoF pattern | With higher-order functions |
| --- | --- |
| [Strategy](../JavaScript/src/behavioural/strategy) | pass the algorithm in: `items.sort((a, b) => a.price - b.price)` |
| [Command](../JavaScript/src/behavioural/command) | a closure: `const undo = () => doc.setText(previous)` |
| [Template Method](../JavaScript/src/behavioural/template-method) | a function that takes the variable steps as arguments |
| [Decorator](../JavaScript/src/structural/decorator) | a wrapper function: `withLogging(fetchUser)` |
| [Iterator](../JavaScript/src/behavioural/iterator) | a generator function |
| [Factory Method](../JavaScript/src/creational/factory-method) | a function that returns objects: `createNotifier(kind)` |

```ts
// A function decorator: adds timing to any async function without changing it.
function timed<A extends unknown[], R>(name: string, fn: (...args: A) => Promise<R>) {
  return async (...args: A): Promise<R> => {
    const start = performance.now();
    try {
      return await fn(...args);
    } finally {
      console.log(`${name} took ${(performance.now() - start).toFixed(1)} ms`);
    }
  };
}

const fetchUser = async (id: string) => ({ id, name: 'Priya' });
const timedFetchUser = timed('fetchUser', fetchUser);
await timedFetchUser('42');
```

**Use it when** the "object" in a pattern would have just one method. Reach for a class when there is real
state or several related methods.

### React: Hooks, Higher-Order Components and Render Props

React components often need to share logic that is not about rendering, such as data fetching, subscriptions
or window size. React has used three patterns for this over the years.

**Higher-Order Component (HOC).** A function that takes a component and returns a new component with extra
props. It is the Decorator pattern applied to components.

```tsx
function withUser<P extends { user: User }>(Component: React.ComponentType<P>) {
  return (props: Omit<P, 'user'>) => {
    const user = useCurrentUser();
    return <Component {...(props as P)} user={user} />;
  };
}
const ProfileWithUser = withUser(Profile);
```

**Render Props.** The component receives a function as a prop and calls it to decide what to render. This
is Strategy and Template Method: the component owns the logic and the caller supplies the rendering.

```tsx
<MousePosition render={({ x, y }) => <p>Pointer at {x}, {y}</p>} />
```

**Hooks** (React 16.8+, now the default). Plain functions whose names start with `use`. They can hold state
and side effects and can call other hooks, so logic is shared by calling a function instead of wrapping
components.

```tsx
function useWindowWidth(): number {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize); // Observer
    return () => window.removeEventListener('resize', onResize); // cleanup on unmount
  }, []);
  return width;
}

function Banner() {
  const width = useWindowWidth();
  return width < 600 ? <MobileBanner /> : <DesktopBanner />;
}
```

**Why hooks won.** HOCs and render props each add a wrapper layer, which leads to "wrapper hell" in the
component tree and to prop-name collisions. Hooks compose like ordinary function calls and keep types simple.
HOCs are still useful for cross-cutting wrappers such as error boundaries or feature flags.

**Related:** [Decorator](../JavaScript/src/structural/decorator) (HOC),
[Strategy](../JavaScript/src/behavioural/strategy) (render props),
[Observer](../JavaScript/src/behavioural/observer) (`useEffect` subscriptions).

---

## 2. Other classic object-oriented patterns

### Null Object

**Problem.** Code is full of `if (logger) logger.log(...)` or `user?.discount ?? 0`. Each null check is a
branch to test and a place to forget one.

**Idea.** Provide a real object that implements the interface and does nothing, or returns a neutral value.
Callers then treat it like any other implementation.

```ts
interface Logger {
  info(message: string): void;
}

class ConsoleLogger implements Logger {
  info(message: string) { console.log(message); }
}

class NullLogger implements Logger {
  info() {} // deliberately does nothing
}

class PaymentService {
  constructor(private readonly logger: Logger = new NullLogger()) {}
  charge(amount: number) {
    this.logger.info(`charging ${amount}`); // no null check needed
  }
}
```

Other common null objects: an empty array instead of `null`, a `GuestUser` with no permissions, and a
`NoDiscount` strategy that returns the price unchanged.

**Use it when** "nothing" has a sensible neutral behaviour.
**Watch out for** cases where a missing value is an error. A null object hides it, so fail loudly instead.

**Related:** [Strategy](../JavaScript/src/behavioural/strategy) (a no-op strategy),
[State](../JavaScript/src/behavioural/state) (a terminal "do nothing" state, like `DeliveredState.next`).

### Object Pool

**Problem.** Some objects are expensive to create and are needed only briefly, for example database
connections, worker threads or large buffers. Creating and discarding them on every request wastes time
and memory.

**Idea.** Keep a set of ready-made objects. Callers *acquire* one, use it and *release* it back. When the
pool is empty, callers wait or the pool grows up to a limit.

```ts
class Pool<T> {
  #idle: T[] = [];
  #waiting: ((item: T) => void)[] = [];
  #created = 0;

  constructor(private readonly create: () => T, private readonly max: number) {}

  async acquire(): Promise<T> {
    const item = this.#idle.pop();
    if (item !== undefined) return item;
    if (this.#created < this.max) {
      this.#created++;
      return this.create();
    }
    return new Promise((resolve) => this.#waiting.push(resolve)); // wait for a release
  }

  release(item: T): void {
    const waiter = this.#waiting.shift();
    if (waiter) waiter(item); // hand straight to the next caller
    else this.#idle.push(item);
  }

  async use<R>(fn: (item: T) => Promise<R>): Promise<R> {
    const item = await this.acquire();
    try {
      return await fn(item);
    } finally {
      this.release(item); // always return it, even on error
    }
  }
}
```

In practice you rarely write one yourself. Database drivers (`pg.Pool`, `mysql2` pools), HTTP agents with
`keepAlive`, and worker-pool libraries already provide pools.

**Watch out for** objects returned in a dirty state (reset them on release), leaks when a caller never
releases (`use()` with `finally` prevents this), and pools that are too small and become a bottleneck.

**Related:** [Flyweight](../JavaScript/src/structural/flyweight). Both reuse objects, but flyweights are
immutable and shared by many callers at once, while a pooled object is mutable and used by one caller at
a time.

### Dependency Injection and Service Locator

**Problem.** If a class creates its own dependencies (`new PostgresUserRepository()`), you cannot swap them
for tests or another environment, and the class is tied to one concrete implementation.

**Idea.** Supply dependencies from outside instead of creating them inside.

- **Dependency Injection (DI):** dependencies are passed in, usually through the constructor. The class
  states what it needs and someone else, the *composition root*, wires everything together.
- **Service Locator:** the class asks a global registry for its dependencies:
  `locator.get('userRepository')`. Swapping is easy, but the dependencies are hidden inside method bodies.

```ts
interface UserRepository {
  findById(id: string): Promise<User | undefined>;
}

class UserService {
  constructor(private readonly users: UserRepository, private readonly clock: () => Date = () => new Date()) {}

  async greet(id: string) {
    const user = await this.users.findById(id);
    return `Good ${this.clock().getHours() < 12 ? 'morning' : 'day'}, ${user?.name ?? 'guest'}`;
  }
}

// Composition root: the one place that knows about concrete classes.
const service = new UserService(new PostgresUserRepository(pool));

// In a test: no database, and a fixed time.
const testService = new UserService(
  { findById: async () => ({ id: '1', name: 'Asha' }) },
  () => new Date('2026-01-01T09:00:00'),
);
```

Constructor injection by hand is enough for most applications. Containers such as InversifyJS, tsyringe,
NestJS or Angular's injector help when the object graph gets large.

**Prefer DI over Service Locator.** With DI the constructor signature documents the dependencies and the
compiler checks them. A service locator hides them, so they show up as runtime errors.

**Related:** [Abstract Factory](../JavaScript/src/creational/abstract-factory) and
[Factory Method](../JavaScript/src/creational/factory-method) are often what you inject when a class needs
to *create* things. [Strategy](../JavaScript/src/behavioural/strategy) is DI applied to an algorithm.

### Specification

**Problem.** Business rules such as "eligible for free shipping" or "VIP customer" end up as long boolean
expressions copied across services, queries and validators.

**Idea.** Turn each rule into an object with `isSatisfiedBy(candidate)` and combine rules with `and`, `or`
and `not`. Rules get names, can be reused, and can be tested on their own.

```ts
class Spec<T> {
  constructor(readonly isSatisfiedBy: (candidate: T) => boolean) {}
  and(other: Spec<T>) { return new Spec<T>((c) => this.isSatisfiedBy(c) && other.isSatisfiedBy(c)); }
  or(other: Spec<T>) { return new Spec<T>((c) => this.isSatisfiedBy(c) || other.isSatisfiedBy(c)); }
  not() { return new Spec<T>((c) => !this.isSatisfiedBy(c)); }
}

type Order = { total: number; country: string; items: number; customerTier: 'gold' | 'standard' };

const overThreshold = new Spec<Order>((o) => o.total >= 999);
const domestic = new Spec<Order>((o) => o.country === 'IN');
const goldCustomer = new Spec<Order>((o) => o.customerTier === 'gold');

const freeShipping = domestic.and(overThreshold.or(goldCustomer));

freeShipping.isSatisfiedBy({ total: 300, country: 'IN', items: 1, customerTier: 'gold' }); // true
orders.filter(freeShipping.isSatisfiedBy);
```

More advanced versions can also translate a specification into a database query, so the same rule works in
memory and in SQL.

**Use it when** rules are reused, combined, or change often.
**Watch out for** over-engineering a single `if` statement.

**Related:** [Composite](../JavaScript/src/structural/composite) (specs form a tree of `and`/`or` nodes) and
[Interpreter](../JavaScript/src/behavioural/interpreter) (evaluating that tree).

### Lazy Initialization

**Problem.** Creating something expensive up front, such as a big image, a parsed config or a connection,
wastes time if it turns out not to be needed.

**Idea.** Create it on first use and cache it. This repository already does this in two places:

- [Proxy](../JavaScript/src/structural/proxy): `LazyImageProxy` creates the `HighResolutionImage` the first
  time `display()` is called (`this.#realImage ??= new HighResolutionImage(...)`).
- [Singleton](../JavaScript/src/creational/singleton): `AppConfiguration.getInstance()` builds the instance
  on the first call.

A reusable helper:

```ts
function lazy<T>(factory: () => T): () => T {
  let created = false;
  let value: T;
  return () => {
    if (!created) {
      value = factory();
      created = true;
    }
    return value;
  };
}

const getConfig = lazy(() => JSON.parse(readFileSync('config.json', 'utf8')));
```

For async values, cache the *promise* rather than the result. Otherwise two callers that arrive at the same
time both start the work.

```ts
let connection: Promise<Db> | undefined;
export const getDb = () => (connection ??= connect(process.env.DATABASE_URL!));
```

Also built in: dynamic `import()` loads a module lazily, and the browser's `loading="lazy"` attribute
lazy-loads images.

**Watch out for** a slow or failing first request, since that is where the cost is paid. Also decide what
happens if the factory throws. The `??=` promise version above caches a rejected promise forever unless you
clear it on failure.

---

## 3. Enterprise patterns

These come from Martin Fowler's *Patterns of Enterprise Application Architecture* (2002). They are about
keeping business logic apart from persistence. ORMs and data libraries implement them, so knowing the names
helps you understand what Prisma, TypeORM, Sequelize, Mongoose or MikroORM are doing.

### Repository

**Problem.** SQL queries and ORM calls are scattered through business code, which makes it hard to test and
ties it to one database.

**Idea.** A repository looks like an in-memory collection of domain objects (`add`, `findById`, `remove`,
plus domain queries). It hides how and where they are stored.

```ts
interface OrderRepository {
  findById(id: string): Promise<Order | undefined>;
  findOpenByCustomer(customerId: string): Promise<Order[]>;
  save(order: Order): Promise<void>;
}

class SqlOrderRepository implements OrderRepository {
  constructor(private readonly db: Db) {}
  async findById(id: string) {
    const row = await this.db.one('select * from orders where id = $1', [id]);
    return row && toOrder(row);
  }
  // ...
}

class InMemoryOrderRepository implements OrderRepository {
  #orders = new Map<string, Order>();
  async findById(id: string) { return this.#orders.get(id); }
  async findOpenByCustomer(customerId: string) {
    return [...this.#orders.values()].filter((o) => o.customerId === customerId && o.status === 'open');
  }
  async save(order: Order) { this.#orders.set(order.id, order); }
}
```

Business code depends on `OrderRepository`. Production code injects the SQL version and tests inject the
in-memory one.

**Watch out for** "generic repositories" that only re-expose the ORM (`findWhere(anyFilter)`), which leak
the database through the abstraction. Name the queries in domain terms.

**Related:** [Facade](../JavaScript/src/structural/facade), [Adapter](../JavaScript/src/structural/adapter),
[Dependency Injection](#dependency-injection-and-service-locator).

### Unit of Work

**Problem.** One business operation changes several objects. Writing each one as soon as it changes means
many round trips, and a failure halfway through leaves the data inconsistent.

**Idea.** Track every object that is created, changed or deleted during the operation, then write all of
it in one transaction at the end, or none of it.

```ts
class UnitOfWork {
  #new = new Set<Entity>();
  #dirty = new Set<Entity>();
  #removed = new Set<Entity>();

  registerNew(e: Entity) { this.#new.add(e); }
  registerDirty(e: Entity) { if (!this.#new.has(e)) this.#dirty.add(e); }
  registerRemoved(e: Entity) { this.#new.delete(e); this.#dirty.delete(e); this.#removed.add(e); }

  async commit(db: Db) {
    await db.transaction(async (tx) => {
      for (const e of this.#new) await tx.insert(e);
      for (const e of this.#dirty) await tx.update(e);
      for (const e of this.#removed) await tx.delete(e);
    });
    this.#new.clear(); this.#dirty.clear(); this.#removed.clear();
  }
}
```

ORMs often include this: MikroORM's `em.flush()`, TypeORM's `EntityManager` inside a transaction, and
Entity Framework's `SaveChanges()` in .NET.

**Related:** [Command](../JavaScript/src/behavioural/command) (pending changes as a list of operations),
[Memento](../JavaScript/src/behavioural/memento) (snapshots used to detect dirty objects).

### Data Mapper

**Problem.** The domain model (classes with behaviour and invariants) and the database schema (tables and
columns) differ in shape. Making one match the other harms one of them.

**Idea.** A separate mapper moves data between objects and the database. Domain objects know nothing about
persistence, and the mapper knows both sides.

```ts
class Money {
  constructor(readonly paise: number) {
    if (!Number.isInteger(paise)) throw new Error('Money is stored in whole paise');
  }
}

class Order {
  constructor(readonly id: string, readonly total: Money, readonly placedAt: Date) {}
}

type OrderRow = { id: string; total_paise: number; placed_at: string };

const OrderMapper = {
  toDomain: (row: OrderRow) => new Order(row.id, new Money(row.total_paise), new Date(row.placed_at)),
  toRow: (order: Order): OrderRow => ({
    id: order.id,
    total_paise: order.total.paise,
    placed_at: order.placedAt.toISOString(),
  }),
};
```

**Use it when** the domain is rich enough that you want it free of persistence concerns.
**Compared with Active Record:** more code, but the domain model can be tested without a database.

**Related:** [Adapter](../JavaScript/src/structural/adapter) (converting between two representations).

### Active Record

**Problem.** For simple applications, a separate repository, mapper and domain model is a lot of ceremony.

**Idea.** Each object wraps one database row and has its own persistence methods: `save()`, `delete()`,
and static finders.

```ts
class User extends Model {
  declare id: number;
  declare email: string;

  static findByEmail(email: string) {
    return this.findOne({ where: { email } });
  }
}

const user = await User.findByEmail('asha@example.com');
user.email = 'asha@example.org';
await user.save();
```

Sequelize, Rails' ActiveRecord, Laravel's Eloquent, Django's ORM and TypeORM's `BaseEntity` mode all use
this pattern.

**Use it when** the domain maps closely to tables and the logic is mostly CRUD.
**Watch out for** business logic and database calls getting mixed together as the model grows, and tests
that need a database. Moving to Data Mapper later is expensive.

### Data Transfer Object (DTO)

**Problem.** Sending domain objects over the wire can leak internal fields (password hashes), bind the API
contract to internal refactors, and fail outright because classes, `Date`s and `Map`s do not survive
`JSON.stringify` as they are.

**Idea.** Define plain, serializable objects with no behaviour, shaped for a particular boundary (HTTP
response, message, form), and map domain objects to and from them explicitly.

```ts
// API contract: only what the client needs, all JSON-safe.
type UserDto = { id: string; displayName: string; joinedOn: string };

const toUserDto = (user: User): UserDto => ({
  id: user.id,
  displayName: `${user.firstName} ${user.lastName}`,
  joinedOn: user.createdAt.toISOString().slice(0, 10),
});
```

Validate DTOs that come in at runtime, because TypeScript types disappear when the code runs. Schema
libraries such as Zod or Valibot give you the validator and the type from one definition:

```ts
import { z } from 'zod';
const CreateUserDto = z.object({ email: z.string().email(), name: z.string().min(1) });
type CreateUserDto = z.infer<typeof CreateUserDto>;
const input = CreateUserDto.parse(await request.json()); // throws on bad input
```

**Related:** [Facade](../JavaScript/src/structural/facade) (`OrderResult` is a small DTO),
[Data Mapper](#data-mapper).

### Identity Map

**Problem.** Loading the same row twice in one request produces two objects for one entity. Changes to one
are not seen through the other, and saving both can overwrite one with the other.

**Idea.** Keep one map from ID to loaded object per unit of work (usually per request). Before going to the
database, check the map. Each entity then has exactly one object, and repeated reads are free.

```ts
class IdentityMap<T> {
  #loaded = new Map<string, T>();
  async get(id: string, load: (id: string) => Promise<T>): Promise<T> {
    const existing = this.#loaded.get(id);
    if (existing) return existing;
    const entity = await load(id);
    this.#loaded.set(id, entity);
    return entity;
  }
}
```

ORMs with a Unit of Work include this. The DataLoader library does something similar for GraphQL: it
batches and caches loads by key within a single request.

**Watch out for** keeping the map alive longer than a request. It then turns into a stale, unbounded cache.

**Related:** [Flyweight](../JavaScript/src/structural/flyweight) (one shared instance per key),
[Memoization](#memoization).

---

## 4. Architectural patterns

GoF patterns organise a few classes. Architectural patterns organise a whole application.

### MVC, MVP and MVVM

All three separate the **Model** (data and business rules) from the **View** (what the user sees). They
differ in what sits between them and how updates flow.

| | Middle piece | How the view updates | Typical home |
| --- | --- | --- | --- |
| **MVC** (Model-View-Controller) | **Controller** handles input and updates the model | View observes the model, or the controller picks a view to render | Server frameworks (Express + templates, Rails, Spring MVC), classic desktop GUIs |
| **MVP** (Model-View-Presenter) | **Presenter** holds all presentation logic; the view is passive and behind an interface | Presenter calls `view.showX(...)` directly | Android before Jetpack, WinForms; easy to unit test |
| **MVVM** (Model-View-ViewModel) | **ViewModel** exposes observable state and commands | Data binding: the view reacts to ViewModel changes automatically | Angular, Vue, Knockout, WPF, SwiftUI; React with hooks is close to it |

```ts
// A tiny framework-free MVVM: the ViewModel is observable and the view only binds.
class CounterViewModel extends EventTarget {
  #count = 0;
  get label() { return `Clicked ${this.#count} times`; }
  increment() {
    this.#count++;
    this.dispatchEvent(new Event('change'));
  }
}

function bind(vm: CounterViewModel, button: HTMLButtonElement, output: HTMLElement) {
  const render = () => (output.textContent = vm.label);
  vm.addEventListener('change', render); // view <- view model
  button.addEventListener('click', () => vm.increment()); // view -> view model
  render();
}
```

**Related:** MVC itself combines GoF patterns: [Observer](../JavaScript/src/behavioural/observer) (view
watches model), [Strategy](../JavaScript/src/behavioural/strategy) (controller as the view's input
strategy) and [Composite](../JavaScript/src/structural/composite) (nested views).

### Layered architecture

**Idea.** Split the application into horizontal layers, each depending only on the layer below it:

```
Presentation   (HTTP handlers, controllers, UI)
     ↓
Application    (use cases, orchestration, transactions)
     ↓
Domain         (entities, business rules)
     ↓
Infrastructure (database, queues, external APIs)
```

**Pros.** Familiar and simple, and each concern has an obvious home.
**Cons.** The domain depends downward on infrastructure, so business rules end up shaped by the database.
Thin "pass-through" layers that only forward calls are a common smell.
Hexagonal and Clean Architecture fix the dependency direction.

**Related:** [Facade](../JavaScript/src/structural/facade). Each layer often offers a facade to the one above.

### Hexagonal architecture (Ports and Adapters)

**Problem.** In a layered design, the core logic ends up depending on Express, Postgres, Kafka and so on, so
it is hard to test and hard to move.

**Idea** (Alistair Cockburn). Put the application core in the middle. It defines **ports**: interfaces for
what it offers (*driving* ports, such as `PlaceOrder`) and what it needs (*driven* ports, such as
`OrderRepository` or `PaymentGateway`). Everything outside is an **adapter** that plugs into a port: an HTTP
controller, a CLI or a test drives the core, and a Postgres repository or Stripe client is driven by it.
Dependencies always point *inwards*.

```ts
// core/ports.ts: owned by the core, with no imports from frameworks
export interface PaymentGateway { charge(cardToken: string, paise: number): Promise<boolean>; }
export interface OrderRepository { save(order: Order): Promise<void>; }

// core/place-order.ts: the use case depends only on ports
export class PlaceOrder {
  constructor(private readonly payments: PaymentGateway, private readonly orders: OrderRepository) {}
  async execute(order: Order, cardToken: string) {
    if (!(await this.payments.charge(cardToken, order.totalPaise))) throw new Error('Payment declined');
    await this.orders.save(order);
  }
}

// adapters/stripe-payment-gateway.ts: depends on the core, never the other way round
export class StripePaymentGateway implements PaymentGateway { /* calls the Stripe SDK */ }

// adapters/http.ts: a driving adapter
app.post('/orders', async (req, res) => {
  await placeOrder.execute(toOrder(req.body), req.body.cardToken);
  res.status(201).end();
});
```

The core can be tested with in-memory adapters and no server, and replacing Stripe or Express touches only
one adapter.

**Related:** [Adapter](../JavaScript/src/structural/adapter) (the name comes from it),
[Dependency Injection](#dependency-injection-and-service-locator).

### Clean Architecture

**Idea** (Robert C. Martin). A ring-shaped version of the same idea, with explicit layers:

```
┌─────────────────────────────────────────────┐
│ Frameworks & Drivers  (web, DB, UI, devices)│
│  ┌───────────────────────────────────────┐  │
│  │ Interface Adapters (controllers,      │  │
│  │ presenters, gateways)                 │  │
│  │  ┌─────────────────────────────────┐  │  │
│  │  │ Use Cases (application rules)   │  │  │
│  │  │  ┌───────────────────────────┐  │  │  │
│  │  │  │ Entities (business rules) │  │  │  │
│  │  │  └───────────────────────────┘  │  │  │
│  │  └─────────────────────────────────┘  │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

**The Dependency Rule:** source code dependencies point only inwards. Inner circles never name anything in
an outer circle, including classes, functions, frameworks and database rows. Data crosses boundaries as
simple structures (see [DTO](#data-transfer-object-dto)).

Hexagonal, Onion and Clean architecture are variations of one principle: **keep the business core
independent of delivery and infrastructure.** Pick whichever vocabulary your team already uses.

**Watch out for** applying every ring to a small CRUD service. The extra mapping between layers is worth it
only when the domain logic is substantial.

### CQRS

**Problem.** One model serves both writes, which need validation and invariants, and reads, which need
denormalized, fast views shaped for each screen. Optimising for one hurts the other.

**Idea** (Command Query Responsibility Segregation). Use separate models, and possibly separate stores, for
changing state (**commands**) and reading it (**queries**). The write side enforces rules and produces
changes. The read side keeps *projections* tailored to each query and updates them from those changes.

```ts
// Write side: a command handler enforces the rules.
type PlaceOrder = { type: 'PlaceOrder'; orderId: string; customerId: string; totalPaise: number };

async function handlePlaceOrder(cmd: PlaceOrder, orders: OrderRepository, bus: Bus<Events>) {
  if (cmd.totalPaise <= 0) throw new Error('Total must be positive');
  await orders.save(new Order(cmd.orderId, cmd.customerId, cmd.totalPaise));
  bus.publish('OrderPlaced', { orderId: cmd.orderId, customerId: cmd.customerId, totalPaise: cmd.totalPaise });
}

// Read side: a projection kept up to date for a "customer dashboard" query.
const spendByCustomer = new Map<string, number>();
bus.subscribe('OrderPlaced', (e) =>
  spendByCustomer.set(e.customerId, (spendByCustomer.get(e.customerId) ?? 0) + e.totalPaise),
);
const getCustomerSpend = (customerId: string) => spendByCustomer.get(customerId) ?? 0; // a query
```

**Use it when** read and write loads or shapes differ a lot, as in dashboards, search or reporting.
**Watch out for** *eventual consistency*: right after a command, the read model may be slightly behind.
CQRS adds moving parts, so do not apply it to simple CRUD.

**Related:** [Command](../JavaScript/src/behavioural/command), [Observer](../JavaScript/src/behavioural/observer)
(projections subscribe to changes), [Event Sourcing](#event-sourcing) (often paired with it).

### Event Sourcing

**Problem.** Storing only the current state loses history. You can see that an account balance is 500 but
not how it got there, which matters for audits, debugging and new reports on past data.

**Idea.** Store the sequence of **events** that happened (`Deposited`, `Withdrew`) in an append-only log.
That log is the source of truth. Current state is derived by *replaying* the events through a reducer.
Snapshots are saved now and then so replay does not always start from zero.

```ts
type AccountEvent =
  | { type: 'Opened'; owner: string }
  | { type: 'Deposited'; amount: number }
  | { type: 'Withdrew'; amount: number };

type Account = { owner: string; balance: number };

const apply = (state: Account, event: AccountEvent): Account => {
  switch (event.type) {
    case 'Opened': return { owner: event.owner, balance: 0 };
    case 'Deposited': return { ...state, balance: state.balance + event.amount };
    case 'Withdrew': return { ...state, balance: state.balance - event.amount };
  }
};

const history: AccountEvent[] = [
  { type: 'Opened', owner: 'Priya' },
  { type: 'Deposited', amount: 1000 },
  { type: 'Withdrew', amount: 500 },
];

const current = history.reduce(apply, { owner: '', balance: 0 }); // { owner: 'Priya', balance: 500 }

// A command validates against current state and returns new events. It never mutates state.
function withdraw(state: Account, amount: number): AccountEvent[] {
  if (amount > state.balance) throw new Error('Insufficient funds');
  return [{ type: 'Withdrew', amount }];
}
```

If you have used Redux, you already know the idea: actions are events and the reducer is `apply`.

**Gains.** A complete audit trail, the ability to rebuild state as of any past point, new projections built
from old events, and a natural fit with CQRS.
**Costs.** Event schemas live forever and need versioning, often with *upcasters* that convert old event
formats. Deleting personal data requires care (crypto-shredding). Querying current state needs projections.

**Related:** [Memento](../JavaScript/src/behavioural/memento) (snapshots),
[Command](../JavaScript/src/behavioural/command), [CQRS](#cqrs).

---

## 5. Concurrency and async patterns

JavaScript runs your code on **one thread with an event loop**. You get concurrency without data races: two
callbacks never run at the same moment, but async operations interleave at every `await`. Real parallelism
needs Worker Threads (Node) or Web Workers (browser), which communicate by message passing. Many classic
concurrency patterns therefore become async patterns in JavaScript.

### Future / Promise

**Problem.** A result will be available later, such as a network response or a file read. Callbacks make
sequencing, error handling and combining results awkward (see [Callback Hell](#callback-hell)).

**Idea.** Return an object that *represents* the eventual value. Callers can attach continuations, pass it
around and combine it with others. JavaScript's `Promise` is this pattern, and `async`/`await` is syntax
on top of it.

```ts
// Sequential
const user = await fetchUser(id);
const orders = await fetchOrders(user.id);

// Concurrent: start both, then wait for both
const [profile, settings] = await Promise.all([fetchProfile(id), fetchSettings(id)]);

// Keep partial results when some fail
const results = await Promise.allSettled(urls.map((u) => fetch(u)));
const ok = results.filter((r) => r.status === 'fulfilled');

// First to succeed / first to settle
const fastest = await Promise.any([mirrorA(), mirrorB()]);
const winner = await Promise.race([work(), timeout(2_000)]);

// Turn a callback API into a promise, with the resolvers exposed
const { promise, resolve, reject } = Promise.withResolvers<string>();
legacyApi((err, data) => (err ? reject(err) : resolve(data)));
```

**Watch out for**
- `await` inside a `for` loop when the iterations are independent. That runs them one after another; use
  `Promise.all`.
- Unhandled rejections, which crash Node by default. Always `await` or `.catch()`.
- A promise that never settles. Add a timeout (see [AbortController](#cancellation-with-abortcontroller)).

**Related:** [Proxy](../JavaScript/src/structural/proxy) (a stand-in for a value that is not there yet),
[Monad](#functor-and-monad) (`then` is a monadic `flatMap`).

### Producer-Consumer

**Problem.** One part of the system produces work (uploads, log lines, messages) at a different rate from
the part that processes it. Coupling them directly means the producer waits on the consumer, or the consumer
gets overwhelmed.

**Idea.** Put a **queue** between them. Producers enqueue and consumers dequeue at their own pace. A
**bounded** queue adds *backpressure*: when it is full, producers wait.

```ts
class AsyncQueue<T> {
  #items: T[] = [];
  #takers: ((item: T) => void)[] = [];
  #putters: (() => void)[] = [];

  constructor(private readonly capacity: number) {}

  async put(item: T): Promise<void> {
    while (this.#items.length >= this.capacity) {
      await new Promise<void>((resolve) => this.#putters.push(resolve)); // backpressure
    }
    const taker = this.#takers.shift();
    if (taker) taker(item);
    else this.#items.push(item);
  }

  async take(): Promise<T> {
    const item = this.#items.shift();
    if (item !== undefined) {
      this.#putters.shift()?.(); // room for a waiting producer
      return item;
    }
    return new Promise((resolve) => this.#takers.push(resolve));
  }
}

const queue = new AsyncQueue<string>(10);

async function consumer(name: string) {
  for (;;) {
    const job = await queue.take();
    console.log(`${name} processing ${job}`);
  }
}
consumer('worker-1');
consumer('worker-2');
for (let i = 0; i < 100; i++) await queue.put(`job-${i}`);
```

At the system level the same pattern appears as message queues (RabbitMQ, SQS, BullMQ on Redis) and Kafka
topics with consumer groups. Node streams build backpressure into `pipe()` and `pipeline()`.

**Related:** [Command](../JavaScript/src/behavioural/command) (queued jobs are commands),
[Observer](../JavaScript/src/behavioural/observer).

### Thread Pool / Worker Pool

**Problem.** CPU-heavy work, such as image processing, hashing or parsing large files, blocks JavaScript's
single thread and freezes the server or UI. Starting a new thread per task is expensive.

**Idea.** Start a fixed number of workers, usually about one per CPU core, and feed them tasks from a queue.
It is an [Object Pool](#object-pool) of threads combined with [Producer-Consumer](#producer-consumer).

In Node, the built-in `worker_threads` module provides the threads. Libraries such as Piscina manage a pool:

```ts
// main.ts
import Piscina from 'piscina';
import { availableParallelism } from 'node:os';

const pool = new Piscina({
  filename: new URL('./resize-worker.ts', import.meta.url).href,
  maxThreads: availableParallelism(),
});
const thumbnails = await Promise.all(images.map((img) => pool.run({ img, width: 200 })));

// resize-worker.ts: runs on another thread
export default ({ img, width }: { img: Uint8Array; width: number }) => resize(img, width);
```

Node already runs a small internal pool (libuv, 4 threads by default) for filesystem, DNS and crypto calls,
which is why `fs.readFile` does not block the event loop. In the browser, use Web Workers, optionally with a
helper such as Comlink.

**Watch out for** overhead. Sending data to a worker copies it unless you *transfer* ArrayBuffers or use
`SharedArrayBuffer`, so tiny tasks can run slower in a pool than inline.

### Read-Write Lock

**Problem.** Many readers can safely use a resource at the same time, but a writer needs exclusive access.
A plain mutex blocks readers from each other for no reason.

**Idea.** Allow any number of concurrent readers *or* exactly one writer.

**In JavaScript** a lock is still needed despite the single thread: an async read-modify-write such as
`const v = await get(); await set(v + 1);` can interleave with another call at each `await`. A small
promise-based lock:

```ts
class ReadWriteLock {
  #readers = 0;
  #writing = false;
  #queue: (() => void)[] = [];

  async read<T>(fn: () => Promise<T>): Promise<T> {
    while (this.#writing) await this.#wait();
    this.#readers++;
    try { return await fn(); } finally { this.#readers--; this.#wake(); }
  }

  async write<T>(fn: () => Promise<T>): Promise<T> {
    while (this.#writing || this.#readers > 0) await this.#wait();
    this.#writing = true;
    try { return await fn(); } finally { this.#writing = false; this.#wake(); }
  }

  #wait() { return new Promise<void>((resolve) => this.#queue.push(resolve)); }
  #wake() { this.#queue.splice(0).forEach((resolve) => resolve()); }
}
```

Built-in alternatives: in the browser, the Web Locks API (`navigator.locks.request(name, { mode: 'shared' })`)
coordinates even across tabs. With real shared memory between workers, use `SharedArrayBuffer` with
`Atomics.wait` and `Atomics.notify`. In databases, use row locks or optimistic concurrency with a version
column.

**Watch out for** *writer starvation*. If readers keep arriving, the writer may never get its turn. Fair
locks make new readers queue once a writer is waiting.

### Active Object

**Problem.** An object is used from several concurrent callers, and making every method thread-safe with
locks is error-prone.

**Idea.** Give the object its own thread of control and a queue. Callers do not run its methods directly:
each call becomes a request on the queue (a [Command](../JavaScript/src/behavioural/command)), and the
caller gets a [Future](#future--promise) back. The object processes requests one at a time, so its state
needs no locks.

```ts
class ActiveObject<S> {
  #tail: Promise<unknown> = Promise.resolve();
  constructor(private state: S) {}

  // Every call is queued behind the previous one, so calls never interleave.
  enqueue<R>(op: (state: S) => Promise<R> | R): Promise<R> {
    const result = this.#tail.then(() => op(this.state));
    this.#tail = result.catch(() => {}); // one failed call must not block the queue
    return result;
  }
}

const account = new ActiveObject({ balance: 0 });
await Promise.all([
  account.enqueue(async (s) => { const b = s.balance; await delay(10); s.balance = b + 100; }),
  account.enqueue(async (s) => { const b = s.balance; await delay(5); s.balance = b + 50; }),
]);
// balance is 150. Without the queue, the second call would read 0 and overwrite the first.
```

An actor (Erlang, Akka, or a JavaScript worker that receives messages) is a generalisation of this pattern.

### Async iterators

**Problem.** Data arrives over time and possibly without end: paginated APIs, file lines, websocket
messages, database cursors. Loading everything first wastes memory, and callbacks make it hard to stop early.

**Idea.** An *async iterator* yields values one at a time, each behind a promise, and `for await...of`
consumes them. It is the [Iterator](../JavaScript/src/behavioural/iterator) pattern for asynchronous data,
with backpressure built in: the producer does not fetch the next item until the consumer asks for it.

```ts
// Hides pagination: callers just see a stream of users.
async function* allUsers(pageSize = 100): AsyncGenerator<User> {
  let cursor: string | undefined;
  do {
    const page = await api.listUsers({ cursor, limit: pageSize });
    yield* page.items;
    cursor = page.nextCursor;
  } while (cursor);
}

for await (const user of allUsers()) {
  if (user.email.endsWith('@example.com')) {
    console.log('found', user.id);
    break; // stops fetching further pages; the generator is closed
  }
}

// Node streams and readline are async iterable too.
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
for await (const line of createInterface({ input: createReadStream('big.log') })) {
  if (line.includes('ERROR')) console.log(line);
}
```

`Array.fromAsync(iterable)` collects an async iterable into an array, and the iterator helpers proposal adds
`.map()`, `.filter()` and `.take()` to async iterators as well.

**Related:** [Iterator](../JavaScript/src/behavioural/iterator), [Producer-Consumer](#producer-consumer).

### Cancellation with AbortController

**Problem.** The user navigates away, a timeout passes, or another request makes this one pointless. A
promise cannot be cancelled on its own, so the work continues and its result gets thrown away.

**Idea.** A standard cancellation token. An `AbortController` owns an `AbortSignal`. Pass the signal to
anything cancellable (`fetch`, `setTimeout` from `timers/promises`, `addEventListener`, many Node APIs, or
your own functions), then call `controller.abort()`.

```ts
// Timeout
const res = await fetch(url, { signal: AbortSignal.timeout(3_000) });

// Cancel the previous search when the user types again
let current: AbortController | undefined;
async function search(term: string) {
  current?.abort();
  current = new AbortController();
  try {
    const res = await fetch(`/search?q=${encodeURIComponent(term)}`, { signal: current.signal });
    render(await res.json());
  } catch (err) {
    if ((err as Error).name !== 'AbortError') throw err; // cancellation is expected, not an error
  }
}

// Combine "the user cancelled" with "it took too long"
const signal = AbortSignal.any([userCancel.signal, AbortSignal.timeout(10_000)]);

// Make your own code cancellable
async function importAll(items: Item[], signal: AbortSignal) {
  for (const item of items) {
    signal.throwIfAborted();
    await importItem(item, { signal }); // pass the signal down so in-flight work stops too
  }
}
```

**Related:** [Observer](../JavaScript/src/behavioural/observer) (the signal emits an `abort` event),
[Future / Promise](#future--promise).

### Retry with exponential backoff

**Problem.** Network calls fail for temporary reasons: a dropped connection, a `503`, or a `429` rate limit.
Failing at once is fragile, but retrying immediately and repeatedly makes an overloaded service worse.

**Idea.** Retry only errors that are likely to be temporary. Wait longer after each attempt (exponential
backoff: 100 ms, 200 ms, 400 ms and so on), add random *jitter* so many clients do not retry in lockstep,
and cap the number of attempts and the delay.

```ts
import { setTimeout as sleep } from 'node:timers/promises';

type RetryOptions = {
  attempts?: number;
  baseMs?: number;
  maxMs?: number;
  isRetryable?: (err: unknown) => boolean;
  signal?: AbortSignal;
};

async function retry<T>(
  fn: (attempt: number) => Promise<T>,
  { attempts = 5, baseMs = 100, maxMs = 5_000, isRetryable = () => true, signal }: RetryOptions = {},
): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt >= attempts || !isRetryable(err)) throw err;
      const backoff = Math.min(maxMs, baseMs * 2 ** (attempt - 1));
      await sleep(Math.random() * backoff, undefined, { signal }); // "full jitter"
    }
  }
}

const data = await retry(
  async () => {
    const res = await fetch(url);
    if (res.status === 429 || res.status >= 500) throw Object.assign(new Error(`HTTP ${res.status}`), { retryable: true });
    return res.json();
  },
  { isRetryable: (err) => (err as { retryable?: boolean }).retryable === true },
);
```

**Rules of thumb**
- Retry only **idempotent** operations, or send an idempotency key so a repeated `POST` cannot charge twice.
- Do not retry `4xx` client errors, except `408` and `429`. Respect a `Retry-After` header if there is one.
- Retries at several layers multiply (3 × 3 × 3 = 27 calls). Retry at one layer, and pair retries with a
  [Circuit Breaker](#circuit-breaker).

**Related:** [Proxy](../JavaScript/src/structural/proxy) and [Decorator](../JavaScript/src/structural/decorator).
Retry is often implemented as a wrapper around a client.

---

## 6. Distributed systems and microservices

Once a system spans several processes, the network becomes part of the design: calls are slow, they fail
partway through, and there is no single transaction across services. These patterns deal with that.

### Circuit Breaker

**Problem.** A downstream service is failing or slow. Callers keep waiting for timeouts, using up threads,
sockets and memory, and that failure spreads up the call chain.

**Idea** (from Michael Nygard's *Release It!*). Wrap calls in a breaker with three states:

```
          failures ≥ threshold
 CLOSED ───────────────────────▶ OPEN ──(cool-down elapses)──▶ HALF-OPEN
   ▲  calls pass through           │ calls fail fast              │ one trial call
   │                               ▲                              │
   └──────── trial succeeds ───────┼────────── trial fails ───────┘
```

```ts
type State = 'closed' | 'open' | 'half-open';

class CircuitBreaker {
  #state: State = 'closed';
  #failures = 0;
  #openedAt = 0;

  constructor(private readonly threshold = 5, private readonly coolDownMs = 10_000) {}

  async call<T>(fn: () => Promise<T>, fallback?: () => T): Promise<T> {
    if (this.#state === 'open') {
      if (Date.now() - this.#openedAt < this.coolDownMs) {
        if (fallback) return fallback();
        throw new Error('Circuit open: failing fast');
      }
      this.#state = 'half-open'; // let one trial call through
    }
    try {
      const result = await fn();
      this.#state = 'closed';
      this.#failures = 0;
      return result;
    } catch (err) {
      this.#failures++;
      if (this.#state === 'half-open' || this.#failures >= this.threshold) {
        this.#state = 'open';
        this.#openedAt = Date.now();
      }
      throw err;
    }
  }
}

const recommendations = new CircuitBreaker();
const items = await recommendations.call(() => recoService.forUser(id), () => []); // degrade gracefully
```

Libraries: `opossum` for Node. A service mesh (Istio, Linkerd) can do this at the network level instead.

**Related:** [State](../JavaScript/src/behavioural/state) (the breaker is a state machine),
[Proxy](../JavaScript/src/structural/proxy) (it stands in front of the real client),
[Retry with backoff](#retry-with-exponential-backoff).

### Saga

**Problem.** Placing an order touches the order, payment and inventory services, each with its own
database. Distributed transactions (two-phase commit) are slow, fragile and often not available.

**Idea.** Split the business transaction into a sequence of **local transactions**, one per service. Each
step has a **compensating action** that semantically undoes it (refund a payment, release stock). If a step
fails, run the compensations for the steps that already finished, in reverse order.

There are two styles:
- **Orchestration:** a central coordinator tells each service what to do next. The flow is easy to follow.
- **Choreography:** each service reacts to the previous service's events. There is no central coordinator,
  but the flow is harder to see.

```ts
type Step = { name: string; run: () => Promise<void>; compensate: () => Promise<void> };

async function runSaga(steps: Step[]) {
  const done: Step[] = [];
  for (const step of steps) {
    try {
      await step.run();
      done.push(step);
    } catch (err) {
      for (const finished of done.reverse()) await finished.compensate(); // undo in reverse order
      throw new Error(`Saga failed at "${step.name}"`, { cause: err });
    }
  }
}

await runSaga([
  { name: 'reserve stock', run: () => inventory.reserve(sku, qty), compensate: () => inventory.release(sku, qty) },
  { name: 'charge card', run: () => payments.charge(card, amount), compensate: () => payments.refund(card, amount) },
  { name: 'schedule shipping', run: () => shipping.schedule(orderId), compensate: () => shipping.cancel(orderId) },
]);
```

The [Facade](../JavaScript/src/structural/facade) example in this repository is a small in-process saga:
`OrderFacade.placeOrder` releases the reserved stock when payment is declined.

**Watch out for** compensations that also fail. They must be idempotent and retried, often from a durable
log, and in-flight saga state must survive restarts. Workflow engines such as Temporal or AWS Step Functions
handle that for you. Also note that the system is *temporarily* inconsistent while a saga runs.

**Related:** [Command](../JavaScript/src/behavioural/command) (`run` and `compensate` are execute and undo),
[Memento](../JavaScript/src/behavioural/memento).

### API Gateway

**Problem.** Clients would have to know dozens of service addresses, make many round trips per screen, and
each service would re-implement authentication, rate limiting and CORS.

**Idea.** One entry point in front of the services. It routes requests, and it can also aggregate several
backend calls into one response, translate protocols, and handle cross-cutting concerns: authentication,
TLS, rate limiting, caching, logging and request IDs.

```ts
// A tiny aggregating gateway route: one client call, three backend calls in parallel.
app.get('/api/dashboard', authenticate, rateLimit, async (req, res) => {
  const [profile, orders, recommendations] = await Promise.all([
    users.get(req.userId),
    ordersClient.recent(req.userId),
    recoBreaker.call(() => reco.forUser(req.userId), () => []),
  ]);
  res.json({ profile, orders, recommendations });
});
```

Products: Kong, NGINX, Envoy, AWS API Gateway, Apollo Router (for GraphQL). A *Backend for Frontend* (BFF)
is a gateway dedicated to one client type, such as one for the mobile app and one for the web app.

**Watch out for** the gateway becoming a bottleneck or a single point of failure, and business logic slowly
moving into it.

**Related:** [Facade](../JavaScript/src/structural/facade) (a facade over services),
[Proxy](../JavaScript/src/structural/proxy), [Middleware](#middleware--pipeline).

### Bulkhead

**Problem.** One slow dependency uses up every connection or worker, so unrelated features fail too. If the
reporting service is slow, checkout should not stop working.

**Idea.** Named after the watertight compartments in a ship's hull: give each dependency or workload its own
**limited** pool of resources, so a flood in one cannot sink the others.

```ts
// Limit how many calls to one dependency can be in flight at once.
function bulkhead(limit: number) {
  let active = 0;
  const waiting: (() => void)[] = [];
  return async <T>(fn: () => Promise<T>): Promise<T> => {
    while (active >= limit) await new Promise<void>((r) => waiting.push(r));
    active++;
    try {
      return await fn();
    } finally {
      active--;
      waiting.shift()?.();
    }
  };
}

const reportingCalls = bulkhead(5); // at most 5 concurrent calls to reporting
const paymentCalls = bulkhead(50); // payments get their own, larger budget
```

At the infrastructure level, bulkheads are separate connection pools, separate thread pools, separate
Kubernetes deployments for critical and non-critical traffic, and resource quotas. `p-limit` is a popular
library for the in-process version.

**Related:** [Object Pool](#object-pool), [Circuit Breaker](#circuit-breaker) (often used together:
the bulkhead limits the damage and the breaker stops the calls).

### Sidecar

**Problem.** Every service needs the same supporting features: mTLS, retries, metrics, log shipping, config
reloading. Re-implementing them in every language and framework is costly and inconsistent.

**Idea.** Run those features in a separate process or container that is deployed next to each service
instance (in the same Kubernetes pod) and shares its network and lifecycle. The application stays simple and
talks to `localhost`, and the sidecar handles the rest.

Examples:
- **Service mesh proxies:** Envoy in Istio, linkerd2-proxy in Linkerd. They handle mTLS, retries, circuit
  breaking and traffic splitting.
- **Log and metrics agents:** Fluent Bit, the OpenTelemetry Collector.
- **Dapr:** state, pub/sub and secrets behind a local HTTP/gRPC API.

**Watch out for** the extra resources and latency of each sidecar, and harder debugging when behaviour lives
outside your code.

**Related:** [Decorator](../JavaScript/src/structural/decorator) and [Proxy](../JavaScript/src/structural/proxy),
applied at process level.

### Strangler Fig

**Problem.** A large legacy system needs replacing, but a big-bang rewrite is risky: long freezes, no
early value, and a high chance of failure.

**Idea** (Martin Fowler, named after a vine that slowly grows around a tree). Put a routing layer (a
[Facade](../JavaScript/src/structural/facade), proxy or gateway) in front of the old system. Move features
one at a time into the new system and route their traffic to it. The legacy system shrinks until it can be
switched off.

```ts
// The routing facade decides, feature by feature, which system serves a request.
const migrated = new Set(['/invoices', '/customers']); // grows over time

app.use(async (req, res) => {
  const target = [...migrated].some((prefix) => req.path.startsWith(prefix)) ? newService : legacyMonolith;
  return proxy(req, res, target);
});
```

**Tips.** Start with features that are low-risk but useful. Use feature flags or a percentage rollout to
switch traffic. Keep the two systems' data in sync during the transition (change data capture, events, or an
[anti-corruption layer](../JavaScript/src/structural/adapter) that translates between the old and new
models).

**Related:** [Proxy](../JavaScript/src/structural/proxy), [Facade](../JavaScript/src/structural/facade),
[Adapter](../JavaScript/src/structural/adapter).

### Transactional Outbox

**Problem.** A service must update its database *and* publish an event ("order placed"). If it writes the
database and then crashes before publishing, the event is lost. If it publishes first and the write fails,
other services hear about something that never happened. There is no transaction that spans a database and
a message broker.

**Idea.** In the **same database transaction** as the business change, insert the event into an `outbox`
table. A separate relay process reads unsent outbox rows, publishes them to the broker and marks them sent.
The event is then guaranteed to be published *at least once* if the change was committed.

```ts
// 1. Business change and event, atomically.
await db.transaction(async (tx) => {
  await tx.query('insert into orders (id, customer_id, total) values ($1, $2, $3)', [id, customerId, total]);
  await tx.query('insert into outbox (id, topic, payload) values ($1, $2, $3)', [
    crypto.randomUUID(),
    'order.placed',
    JSON.stringify({ id, customerId, total }),
  ]);
});

// 2. The relay: poll the outbox (or tail it with change data capture, e.g. Debezium).
setInterval(async () => {
  const rows = await db.query('select * from outbox where sent_at is null order by created_at limit 100');
  for (const row of rows) {
    await broker.publish(row.topic, row.payload, { messageId: row.id });
    await db.query('update outbox set sent_at = now() where id = $1', [row.id]);
  }
}, 1_000);
```

Because delivery is at least once, consumers must be **idempotent**: deduplicate by `messageId`. The matching
pattern on the consumer side is called the *Inbox*.

**Related:** [Observer](../JavaScript/src/behavioural/observer), [Saga](#saga) (sagas often move forward
through outbox events), [Event Sourcing](#event-sourcing) (where the event log is itself the outbox).

---

## 7. Functional patterns

Functional programming has its own pattern vocabulary. JavaScript is not a pure functional language, but
it has first-class functions, closures and immutable-friendly array methods, so these patterns show up in
everyday code.

### Functor and Monad

These names sound academic, but you already use both.

**Functor.** A container with a `map` that applies a function to the value(s) inside and returns the same
kind of container. `Array` is a functor: `[1, 2, 3].map(double)` returns an array. A functor must obey two
laws: mapping the identity function changes nothing, and `map(f).map(g)` equals `map(x => g(f(x)))`.

**Monad.** A functor that also has a `flatMap` (also called `chain`, `bind` or `then`). The function you pass
returns *another container*, and `flatMap` flattens the result so containers do not nest. This lets you
chain steps that each might produce zero or many values, fail, or happen later.

| Monad-like type | What the container means | `flatMap` equivalent |
| --- | --- | --- |
| `Array` | zero or more values | `arr.flatMap(fn)` |
| `Promise` | a value that arrives later, or an error | `p.then(fn)` when `fn` returns a promise |
| `Maybe` / `Option` | a value or nothing | `?.` and `??` for simple cases |
| `Result` / `Either` | a value or a typed error | user-defined or a library (neverthrow, Effect) |

```ts
// Array: flatMap flattens [[...], [...]] into [...]
const tags = posts.flatMap((post) => post.tags);

// Promise: then() flattens Promise<Promise<T>> into Promise<T>
fetchUser(id).then((user) => fetchOrders(user.id)).then((orders) => render(orders));

// A Result type: errors become values that you have to handle, instead of exceptions.
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });
const flatMap = <T, U, E>(r: Result<T, E>, fn: (value: T) => Result<U, E>): Result<U, E> =>
  r.ok ? fn(r.value) : r;

const parseAge = (s: string): Result<number> => (/^\d+$/.test(s) ? ok(Number(s)) : err('not a number'));
const checkAdult = (age: number): Result<number> => (age >= 18 ? ok(age) : err('must be 18 or over'));

flatMap(parseAge('42'), checkAdult); // { ok: true, value: 42 }
flatMap(parseAge('abc'), checkAdult); // { ok: false, error: 'not a number' }; checkAdult never ran
```

The benefit: write the happy path as a chain, and the container takes care of emptiness, errors or
asynchrony at every step, without `if` checks between the steps.

**Related:** [Chain of Responsibility](../JavaScript/src/behavioural/chain-of-responsibility) and
[Middleware](#middleware--pipeline) (both chain steps), [Null Object](#null-object) (`Maybe` solves the same
problem).

### Currying and partial application

**Problem.** You call a general function many times with some of the same arguments, or you need a
one-argument function for `map` or `filter` but have a multi-argument one.

**Idea.**
- **Partial application:** fix some arguments now and get back a function that takes the rest.
- **Currying:** turn `f(a, b, c)` into `f(a)(b)(c)`, a chain of one-argument functions, so you can stop
  after any argument.

```ts
// Partial application with bind or a closure
const log = (level: string, scope: string, message: string) => console.log(`[${level}] ${scope}: ${message}`);
const warnPayments = log.bind(null, 'WARN', 'payments');
warnPayments('card declined'); // [WARN] payments: card declined

// Hand-curried functions, handy in pipelines
const hasStatus = (status: string) => (order: { status: string }) => order.status === status;
const priceOver = (min: number) => (item: { price: number }) => item.price > min;

orders.filter(hasStatus('shipped'));
items.filter(priceOver(500));

// A generic curry helper
const curry = (fn: (...args: any[]) => any) =>
  function curried(...args: any[]): any {
    return args.length >= fn.length ? fn(...args) : (...more: any[]) => curried(...args, ...more);
  };
const add3 = curry((a: number, b: number, c: number) => a + b + c);
add3(1)(2)(3); // 6
add3(1, 2)(3); // 6
```

**Watch out for** too much currying in TypeScript. Generic curry helpers are hard to type well, and
`f(a)(b)(c)` everywhere hurts readability. Hand-written closures like `hasStatus` are usually enough.

**Related:** [Factory Method](../JavaScript/src/creational/factory-method) (a function that returns
configured functions), [Builder](../JavaScript/src/creational/builder) (supplying arguments step by step).

### Memoization

**Problem.** A pure but expensive function is called repeatedly with the same arguments. Examples are
recursive algorithms, derived UI state and costly parsing.

**Idea.** Cache results by argument. On a repeat call, return the cached value instead of recomputing. This
is only correct for **pure** functions, whose output depends only on their input and which have no side
effects.

```ts
type Cache<A, R> = { has(key: A): boolean; get(key: A): R | undefined; set(key: A, value: R): unknown };

function memoize<A, R>(fn: (arg: A) => R, cache: Cache<A, R> = new Map<A, R>()): (arg: A) => R {
  return (arg) => {
    if (cache.has(arg)) return cache.get(arg)!;
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

const fib: (n: number) => bigint = memoize((n) => (n < 2 ? BigInt(n) : fib(n - 1) + fib(n - 2)));
fib(200); // instant; without memoization this needs about 2^200 calls

// Object keys: a WeakMap lets cached entries be garbage-collected along with their key.
const layoutFor = memoize((node: TreeNode) => computeLayout(node), new WeakMap<TreeNode, Layout>());
```

In React, `useMemo`, `useCallback` and `React.memo` memoize per component. Reselect's `createSelector`
memoizes derived Redux state.

**Watch out for** unbounded caches (use an LRU with a size limit or a TTL), keys that are compared by
reference (`{}` is never equal to `{}`), and memoizing cheap functions, where the cache lookup costs more
than the work.

**Related:** [Proxy](../JavaScript/src/structural/proxy) (a caching proxy),
[Flyweight](../JavaScript/src/structural/flyweight) and [Identity Map](#identity-map) (one cached object per
key).

### Lenses

**Problem.** Updating a deeply nested field *immutably*, as Redux and React state require, means copying
every level by hand:

```ts
const next = {
  ...state,
  user: { ...state.user, address: { ...state.user.address, city: 'Chennai' } },
};
```

**Idea.** A **lens** is a pair of functions that focuses on one part of a structure: `get(whole)` and
`set(part, whole)`, where `set` returns a new whole. Lenses *compose*, so you can build a lens to a deep
field from lenses to each level and reuse it for reading, setting and transforming.

```ts
type Lens<S, A> = { get: (s: S) => A; set: (a: A, s: S) => S };

const prop = <S, K extends keyof S>(key: K): Lens<S, S[K]> => ({
  get: (s) => s[key],
  set: (a, s) => ({ ...s, [key]: a }),
});

const compose = <A, B, C>(outer: Lens<A, B>, inner: Lens<B, C>): Lens<A, C> => ({
  get: (a) => inner.get(outer.get(a)),
  set: (c, a) => outer.set(inner.set(c, outer.get(a)), a),
});

const over = <S, A>(lens: Lens<S, A>, fn: (a: A) => A, s: S): S => lens.set(fn(lens.get(s)), s);

type State = { user: { name: string; address: { city: string; pin: string } } };

type User = State['user'];
type Address = User['address'];

const userAddress = compose(prop<State, 'user'>('user'), prop<User, 'address'>('address'));
const city = compose(userAddress, prop<Address, 'city'>('city'));

const next = city.set('Chennai', state); // a new object; state is unchanged
const shouted = over(city, (c) => c.toUpperCase(), state);
```

**In practice** most JavaScript code uses Immer instead (also built into Redux Toolkit). You "mutate" a
draft and get a new immutable object back, which solves the same problem with plain JavaScript syntax.
Lens libraries (optics-ts, monocle-ts) are useful when you want to reuse and compose focus paths.

**Related:** [Memento](../JavaScript/src/behavioural/memento) and
[Prototype](../JavaScript/src/creational/prototype) (both deal with copying state safely).

---

## 8. Anti-patterns

An anti-pattern is a common solution that looks reasonable but causes more problems than it solves. Knowing
their names makes them easier to spot in code review.

### God Object

**Symptoms.** One class or module that knows and does too much: `AppManager`, `Utils`, `Helpers`, `Service`
with 3,000 lines, 40 dependencies and methods for billing, emails and PDF export. Almost every change
touches it, and every merge conflicts in it.

**Why it hurts.** It breaks the single responsibility principle. It is hard to test (huge setup), hard to
understand, and risky to change.

**Fix.** Find its cohesive responsibilities and extract them, for example by noting which fields each method
uses. Use [Facade](../JavaScript/src/structural/facade) to keep the old entry point while delegating to the
new classes, and [Mediator](../JavaScript/src/behavioural/mediator) or events to remove the need for one
central hub. Then move callers over to the new classes, [Strangler Fig](#strangler-fig) style.

### Spaghetti Code

**Symptoms.** Tangled control flow with no clear structure: long functions, deep nesting, global variables
changed from many places, copy-pasted blocks that drift apart, and flags that alter behaviour far from where
they are set. It is hard to say what a change will affect.

**Fix.** Use small functions with clear names, early returns instead of nesting, and explicit inputs and
outputs instead of shared mutable state. Patterns help with specific tangles:
- [State](../JavaScript/src/behavioural/state) or a lookup table instead of `switch` statements repeated
  everywhere.
- [Strategy](../JavaScript/src/behavioural/strategy) or [Template Method](../JavaScript/src/behavioural/template-method)
  instead of copy-paste with small differences.

Write tests that pin down current behaviour *before* you refactor.

### Golden Hammer

**Symptoms.** "If all you have is a hammer, everything looks like a nail." The team uses one familiar tool or
pattern for everything: microservices for a two-person app, Redux for a form, Kafka for a cron job,
`AbstractFactoryFactoryBean` for an `if` statement. Pattern catalogues like this repository can make it
worse.

**Why it hurts.** Accidental complexity. The solution fits the tool instead of the problem, and simple
changes become expensive.

**Fix.** Start from the problem. Prefer the simplest thing that works (a function before a class, a module
before a microservice), and add a pattern when the pain it solves actually appears: when a second
implementation arrives, when tests need a seam, or when the `switch` grows a third branch. Every pattern
here has a cost listed in its "Watch out for" section, so weigh it.

### Callback Hell

**Symptoms.** Also called the *pyramid of doom*: nested callbacks for sequential async steps, with the same
error handling repeated at every level.

```js
getUser(id, (err, user) => {
  if (err) return handle(err);
  getOrders(user.id, (err, orders) => {
    if (err) return handle(err);
    getInvoice(orders[0].id, (err, invoice) => {
      if (err) return handle(err);
      sendEmail(user.email, invoice, (err) => {
        if (err) return handle(err);
        console.log('done');
      });
    });
  });
});
```

**Fix.** Use [promises](#future--promise) and `async`/`await`. Wrap old callback APIs with
`util.promisify` or `Promise.withResolvers`, and use the promise-based Node APIs (`node:fs/promises`,
`node:timers/promises`).

```ts
try {
  const user = await getUser(id);
  const orders = await getOrders(user.id);
  const invoice = await getInvoice(orders[0].id);
  await sendEmail(user.email, invoice);
  console.log('done');
} catch (err) {
  handle(err); // one place for every step's errors
}
```

For streams of events rather than single results, use [async iterators](#async-iterators).

---

## 9. Further reading

- **Design Patterns: Elements of Reusable Object-Oriented Software:** Gamma, Helm, Johnson, Vlissides (1994).
  The original 23.
- **Learning JavaScript Design Patterns:** Addy Osmani. Free online at
  [patterns.dev](https://www.patterns.dev/), which also covers React and rendering patterns.
- **Patterns of Enterprise Application Architecture:** Martin Fowler (2002). Repository, Unit of Work, Data
  Mapper, Active Record, DTO, Identity Map. There is a catalogue at
  [martinfowler.com/eaaCatalog](https://martinfowler.com/eaaCatalog/).
- **Release It!:** Michael Nygard. Circuit Breaker, Bulkhead and other stability patterns.
- **Microservices Patterns:** Chris Richardson, with a catalogue at
  [microservices.io/patterns](https://microservices.io/patterns/). Saga, Outbox, API Gateway, CQRS and
  Event Sourcing.
- **Clean Architecture:** Robert C. Martin. **Hexagonal Architecture:** Alistair Cockburn's original article.
- **Cloud Design Patterns:** the Azure Architecture Center catalogue. Vendor-neutral descriptions of Retry,
  Circuit Breaker, Bulkhead, Sidecar, Strangler Fig and more.
- **Refactoring:** Martin Fowler; **AntiPatterns:** Brown et al. How to get out of the anti-patterns above.
