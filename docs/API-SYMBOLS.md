# Generated Velocex 0.1.0 API reference

Generated from the installed Velocex 0.1.0 TypeScript declarations. This index documents exported declarations and aliases across the package modules. The package declaration files remain authoritative for complete parameter, generic, and return types.

**562 declaration records** across 79 declaration modules.

## adapters

### `AdapterCategory`

- Kind: type
- Declaration module: `adapters/adapter.d.ts`

```ts
export type AdapterCategory = 'motion' | 'react' | 'dom' | 'accessibility' | 'gesture' | 'state' | 'renderer' | 'physics' | 'custom';
```

### `AdapterDefinition`

- Kind: interface
- Declaration module: `adapters/adapter.d.ts`

```ts
export interface AdapterDefinition<TInput = unknown, TOutput = unknown> extends VelocexAdapter<TInput, TOutput> {
    readonly metadata?: Readonly<Record<string, unknown>>;
}
```

### `createAdapter`

- Kind: function
- Declaration module: `adapters/adapter.d.ts`

```ts
export declare function createAdapter<TInput, TOutput>(definition: AdapterDefinition<TInput, TOutput>): VelocexAdapter<TInput, TOutput>;
```

### `VelocexAdapter`

- Kind: interface
- Declaration module: `adapters/adapter.d.ts`

```ts
export interface VelocexAdapter<TInput = unknown, TOutput = unknown> {
    readonly id: string;
    readonly name: string;
    readonly version?: string;
    readonly category: AdapterCategory;
    readonly capabilities: readonly string[];
    setup?(): void;
    supports(input: unknown): input is TInput;
    connect(input: TInput): TOutput;
    dispose?(): void;
}
```

### `adapt`

- Kind: const
- Declaration module: `adapters/binding.d.ts`

```ts
export declare const adapt: typeof bind;
```

### `bind`

- Kind: function
- Declaration module: `adapters/binding.d.ts`

```ts
export declare function bind<TFunction extends Function>(original: TFunction, options?: BindingOptions): BindingDescriptor<TFunction>;
```

### `BindingDescriptor`

- Kind: interface
- Declaration module: `adapters/binding.d.ts`

```ts
export interface BindingDescriptor<TFunction extends Function = Function> {
    readonly kind: string;
    readonly name: string;
    readonly original: TFunction;
    readonly capabilities: readonly string[];
    bind<TNext extends Function>(original: TNext, options?: BindingOptions): BindingDescriptor<TNext>;
    adapt<TNext extends Function>(original: TNext, options?: BindingOptions): BindingDescriptor<TNext>;
    V<const T extends Record<string, MotionState>>(states: T): Variation<T> & Readonly<T> & {
        readonly binding: BindingDescriptor<TFunction>;
    };
}
```

### `BindingOptions`

- Kind: interface
- Declaration module: `adapters/binding.d.ts`

```ts
export interface BindingOptions {
    readonly kind?: string;
    readonly name?: string;
    readonly capabilities?: readonly string[];
}
```

### `AdapterCapabilities`

- Kind: const
- Declaration module: `adapters/capabilities.d.ts`

```ts
export declare const AdapterCapabilities: Readonly<{
    readonly animation: "animation";
    readonly timeline: "timeline";
    readonly sequence: "sequence";
    readonly gestures: "gestures";
    readonly keyboard: "keyboard";
    readonly focus: "focus";
    readonly reducedMotion: "reduced-motion";
    readonly subscriptions: "subscriptions";
    readonly physics: "physics";
    readonly rendering: "rendering";
    readonly diagnostics: "diagnostics";
}>;
```

### `AdapterCapability`

- Kind: type
- Declaration module: `adapters/capabilities.d.ts`

```ts
export type AdapterCapability = typeof AdapterCapabilities[keyof typeof AdapterCapabilities];
```

### `hasCapabilities`

- Kind: function
- Declaration module: `adapters/capabilities.d.ts`

```ts
export declare function hasCapabilities(actual: readonly string[], required: readonly string[]): boolean;
```

### `missingCapabilities`

- Kind: function
- Declaration module: `adapters/capabilities.d.ts`

```ts
export declare function missingCapabilities(actual: readonly string[], required: readonly string[]): string[];
```

### `AriaAdapter`

- Kind: function
- Declaration module: `adapters/factory.d.ts`

```ts
export declare function AriaAdapter<T extends Function>(hook: T, options?: BindingOptions): BindingDescriptor<T>;
```

### `DOMAdapter`

- Kind: re-export
- Declaration module: `adapters/factory.d.ts`

```ts
export { DOMAdapter } from '../react-dom/index.js';
```

### `FunctionAdapter`

- Kind: function
- Declaration module: `adapters/factory.d.ts`

```ts
export declare function FunctionAdapter<T extends Function>(fn: T, options?: BindingOptions): BindingDescriptor<T>;
```

### `HookAdapter`

- Kind: function
- Declaration module: `adapters/factory.d.ts`

```ts
export declare function HookAdapter<T extends Function>(hook: T, options?: BindingOptions): BindingDescriptor<T>;
```

### `PhysicsAdapter`

- Kind: function
- Declaration module: `adapters/factory.d.ts`

```ts
export declare function PhysicsAdapter<T extends Function>(implementation: T): BindingDescriptor<T>;
```

### `ReactAdapter`

- Kind: function
- Declaration module: `adapters/factory.d.ts`

```ts
export declare function ReactAdapter<T extends object>(react: T): ReactBridge<T>;
```

### `RendererAdapter`

- Kind: function
- Declaration module: `adapters/factory.d.ts`

```ts
export declare function RendererAdapter<T extends Function>(renderer: T): BindingDescriptor<T>;
```

### `defaultAdapterRegistry`

- Kind: const
- Declaration module: `adapters/global-registry.d.ts`

```ts
export declare const defaultAdapterRegistry: AdapterRegistry<VelocexAdapter<unknown, unknown>>;
```

### `registerAdapter`

- Kind: function
- Declaration module: `adapters/global-registry.d.ts`

```ts
export declare function registerAdapter<T extends VelocexAdapter>(adapter: T): T;
```

### `resolveAdapter`

- Kind: function
- Declaration module: `adapters/global-registry.d.ts`

```ts
export declare function resolveAdapter(input: unknown, capability?: string): VelocexAdapter | undefined;
```

### `unregisterAdapter`

- Kind: function
- Declaration module: `adapters/global-registry.d.ts`

```ts
export declare function unregisterAdapter(id: string): boolean;
```

### `adapt`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { bind, adapt } from './binding.js';
```

### `Adapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { Adapter } from './adapter.js';
```

### `AdapterCapabilities`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { AdapterCapabilities, hasCapabilities, missingCapabilities } from './capabilities.js';
```

### `AdapterRegistry`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { AdapterRegistry } from './registry.js';
```

### `AdapterResolver`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { AdapterResolver } from './resolver.js';
```

### `AriaAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `bind`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { bind, adapt } from './binding.js';
```

### `createAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { createAdapter } from './adapter.js';
```

### `createNamespaceBridge`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { createNamespaceBridge } from './namespace.js';
```

### `defaultAdapterRegistry`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { registerAdapter, unregisterAdapter, resolveAdapter, defaultAdapterRegistry } from './global-registry.js';
```

### `DOMAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `FunctionAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `hasCapabilities`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { AdapterCapabilities, hasCapabilities, missingCapabilities } from './capabilities.js';
```

### `HookAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `missingCapabilities`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { AdapterCapabilities, hasCapabilities, missingCapabilities } from './capabilities.js';
```

### `PhysicsAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `ReactAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `registerAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { registerAdapter, unregisterAdapter, resolveAdapter, defaultAdapterRegistry } from './global-registry.js';
```

### `RendererAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { HookAdapter, FunctionAdapter, ReactAdapter, AriaAdapter, DOMAdapter, PhysicsAdapter, RendererAdapter } from './factory.js';
```

### `resolveAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { registerAdapter, unregisterAdapter, resolveAdapter, defaultAdapterRegistry } from './global-registry.js';
```

### `unregisterAdapter`

- Kind: re-export
- Declaration module: `adapters/index.d.ts`

```ts
export { registerAdapter, unregisterAdapter, resolveAdapter, defaultAdapterRegistry } from './global-registry.js';
```

### `createNamespaceBridge`

- Kind: function
- Declaration module: `adapters/namespace.d.ts`

```ts
export declare function createNamespaceBridge<TNamespace extends object>(id: string, namespace: TNamespace, capabilityMap: Readonly<Record<string, readonly string[]>>, options?: {
    readonly groups?: Readonly<Record<string, readonly string[]>>;
}): NamespaceBridge<TNamespace>;
```

### `NamespaceBridge`

- Kind: interface
- Declaration module: `adapters/namespace.d.ts`

```ts
export interface NamespaceBridge<TNamespace extends object = object> {
    readonly id: string;
    readonly namespace: TNamespace;
    readonly capabilities: readonly string[];
    readonly names: readonly string[];
    supports(capabilityOrExport: string): boolean;
    has(name: string): boolean;
    get<T = unknown>(name: string): T | undefined;
    require<T = unknown>(name: string): T;
    bind(name: string, options?: {
        readonly kind?: string;
        readonly capabilities?: readonly string[];
    }): BindingDescriptor<Function>;
}
```

### `AdapterRegistry`

- Kind: class
- Declaration module: `adapters/registry.d.ts`

```ts
export declare class AdapterRegistry<TAdapter extends RegisteredAdapter = RegisteredAdapter> {
    #private;
    register(adapter: TAdapter): this;
    get(id: string): TAdapter | undefined;
    has(id: string): boolean;
    list(): readonly TAdapter[];
    findByCapability(capability: string): readonly TAdapter[];
    unregister(id: string): boolean;
    clear(): void;
}
```

### `RegisteredAdapter`

- Kind: interface
- Declaration module: `adapters/registry.d.ts`

```ts
export interface RegisteredAdapter {
    readonly id: string;
    readonly version?: string;
    readonly capabilities?: readonly string[];
    setup?(): void;
    dispose?(): void;
}
```

### `AdapterResolver`

- Kind: class
- Declaration module: `adapters/resolver.d.ts`

```ts
export declare class AdapterResolver {
    private readonly registry;
    constructor(registry?: AdapterRegistry<VelocexAdapter>);
    register(adapter: VelocexAdapter): this;
    resolve(input: unknown, capability?: string): VelocexAdapter | undefined;
    require(input: unknown, capability?: string): VelocexAdapter;
    list(): readonly VelocexAdapter[];
    dispose(): void;
}
```

## cli

### `CLI_COMMANDS`

- Kind: const
- Declaration module: `cli/index.d.ts`

```ts
export declare const CLI_COMMANDS: Readonly<{
    init: "Create a Velocex project configuration";
    add: "Add an optional Velocex integration";
    examples: "List or copy a runnable Velocex example";
    inspect: "Inspect package metadata and exports";
    doctor: "Check runtime and project prerequisites";
    build: "Build ESM, CommonJS and TypeScript declarations";
    test: "Run the Velocex test suite";
}>;
```

### `parseCommand`

- Kind: function
- Declaration module: `cli/index.d.ts`

```ts
export declare function parseCommand(argv: readonly string[]): ParsedCommand;
```

### `ParsedCommand`

- Kind: interface
- Declaration module: `cli/index.d.ts`

```ts
export interface ParsedCommand {
    readonly command: VelocexCommand | 'help' | 'version';
    readonly args: readonly string[];
    readonly flags: Readonly<Record<string, string | boolean>>;
}
```

### `VelocexCommand`

- Kind: type
- Declaration module: `cli/index.d.ts`

```ts
export type VelocexCommand = 'init' | 'add' | 'examples' | 'inspect' | 'doctor' | 'build' | 'test';
```

## collections

### `chunk`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function chunk<T>(values: readonly T[], size: number): T[][];
```

### `groupBy`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function groupBy<T, K extends PropertyKey>(values: readonly T[], keyOf: (value: T, index: number) => K): Map<K, T[]>;
```

### `partition`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function partition<T>(values: readonly T[], predicate: (value: T, index: number) => boolean): [T[], T[]];
```

### `range`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function range(start: number, end: number, step?: number): number[];
```

### `shuffle`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function shuffle<T>(values: readonly T[], random?: () => number): T[];
```

### `unique`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function unique<T>(values: readonly T[]): T[];
```

### `zip`

- Kind: function
- Declaration module: `collections/arrays.d.ts`

```ts
export declare function zip<T, U>(left: readonly T[], right: readonly U[]): Array<readonly [T, U]>;
```

### `deepClone`

- Kind: function
- Declaration module: `collections/objects.d.ts`

```ts
export declare function deepClone<T>(value: T): T;
```

### `deepFreeze`

- Kind: function
- Declaration module: `collections/objects.d.ts`

```ts
export declare function deepFreeze<T>(value: T): Readonly<T>;
```

### `isPlainObject`

- Kind: function
- Declaration module: `collections/objects.d.ts`

```ts
export declare function isPlainObject(value: unknown): value is Record<string, unknown>;
```

### `mergeDeep`

- Kind: function
- Declaration module: `collections/objects.d.ts`

```ts
export declare function mergeDeep<T extends Record<string, unknown>>(target: T, source: Partial<T>): T;
```

### `omit`

- Kind: function
- Declaration module: `collections/objects.d.ts`

```ts
export declare function omit<T extends object, K extends keyof T>(source: T, keys: readonly K[]): Omit<T, K>;
```

### `pick`

- Kind: function
- Declaration module: `collections/objects.d.ts`

```ts
export declare function pick<T extends object, K extends keyof T>(source: T, keys: readonly K[]): Pick<T, K>;
```

## core

### `computed`

- Kind: function
- Declaration module: `core/computed.d.ts`

```ts
export declare function computed<T>(getter: () => T, dependencies: readonly ReadonlySignal<unknown>[]): ComputedSignal<T>;
```

### `ComputedSignal`

- Kind: interface
- Declaration module: `core/computed.d.ts`

```ts
export interface ComputedSignal<T> extends ReadonlySignal<T> {
    /** Detaches every dependency subscription. Calling dispose more than once is safe. */
    dispose(): void;
}
```

### `constrain`

- Kind: function
- Declaration module: `core/constrain.d.ts`

```ts
export declare function constrain(source: ReadonlySignal<number>, range: NumericRange): ConstrainedSignal;
```

### `ConstrainedSignal`

- Kind: interface
- Declaration module: `core/constrain.d.ts`

```ts
export interface ConstrainedSignal extends ReadonlySignal<number> {
    dispose(): void;
}
```

### `NumericRange`

- Kind: interface
- Declaration module: `core/constrain.d.ts`

```ts
export interface NumericRange {
    readonly min: number;
    readonly max: number;
}
```

### `approximately`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `average`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `batch`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `batchSignals`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { velo, signal, batchSignals } from './signal.js';
```

### `clamp`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `computed`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { computed } from './computed.js';
```

### `constrain`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { constrain } from './constrain.js';
```

### `createStore`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `degrees`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `derive`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `distance`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `effect`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `ifElse`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `interpolate`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `inverseLerp`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `lerp`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `magnitude`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `max`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `median`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `min`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `normalize`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `radians`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `readonly`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `remap`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `roundTo`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `schema`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { schema, schemaField } from './schema.js';
```

### `schemaField`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { schema, schemaField } from './schema.js';
```

### `signal`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { velo, signal, batchSignals } from './signal.js';
```

### `smootherstep`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `smoothstep`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `standardDeviation`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `store`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `subscribe`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `sum`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `table`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { table } from './table.js';
```

### `transaction`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `unsubscribe`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `untrack`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `variance`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `velo`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { velo, signal, batchSignals } from './signal.js';
```

### `watch`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { effect, watch, readonly, untrack, derive, store, createStore, subscribe, unsubscribe, batch, transaction } from './reactivity.js';
```

### `withinRange`

- Kind: re-export
- Declaration module: `core/index.d.ts`

```ts
export { clamp, lerp, inverseLerp, interpolate, normalize, remap, min, max, sum, average, median, variance, standardDeviation, radians, degrees, roundTo, smoothstep, smootherstep, approximately, withinRange, distance, magnitude, ifElse } from './math.js';
```

### `approximately`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function approximately(a: number, b: number, epsilon?: number): boolean;
```

### `average`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function average(values: readonly number[]): number;
```

### `clamp`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function clamp(value: number, minimum: number, maximum: number): number;
```

### `degrees`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function degrees(radiansValue: number): number;
```

### `distance`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function distance(a: number, b: number): number;
```

### `ifElse`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function ifElse<T>(condition: boolean | (() => boolean), whenTrue: () => T, whenFalse: () => T): T;
```

### `interpolate`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function interpolate(stops: readonly number[], progress: number): number;
```

### `inverseLerp`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function inverseLerp(start: number, end: number, value: number): number;
```

### `lerp`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function lerp(start: number, end: number, progress: number): number;
```

### `magnitude`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function magnitude(values: readonly number[]): number;
```

### `max`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function max(values: readonly number[]): number;
```

### `median`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function median(values: readonly number[]): number;
```

### `min`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function min(values: readonly number[]): number;
```

### `normalize`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function normalize(value: number, minimum: number, maximum: number): number;
```

### `radians`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function radians(degrees: number): number;
```

### `remap`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function remap(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number;
```

### `roundTo`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function roundTo(value: number, precision?: number): number;
```

### `smootherstep`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function smootherstep(edge0: number, edge1: number, value: number): number;
```

### `smoothstep`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function smoothstep(edge0: number, edge1: number, value: number): number;
```

### `standardDeviation`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function standardDeviation(values: readonly number[]): number;
```

### `sum`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function sum(values: readonly number[]): number;
```

### `variance`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function variance(values: readonly number[]): number;
```

### `withinRange`

- Kind: function
- Declaration module: `core/math.d.ts`

```ts
export declare function withinRange(value: number, minimum: number, maximum: number): boolean;
```

### `batch`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function batch<T>(operation: () => T): T;
```

### `createStore`

- Kind: const
- Declaration module: `core/reactivity.d.ts`

```ts
export declare const createStore: typeof store;
```

### `derive`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function derive<T>(getter: () => T, dependencies: readonly ReadonlySignal<unknown>[]): ReadonlySignal<T> & {
    dispose(): void;
};
```

### `effect`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function effect(run: () => void, dependencies?: readonly ReadonlySignal<unknown>[], options?: EffectOptions): ReactiveEffect;
```

### `EffectOptions`

- Kind: interface
- Declaration module: `core/reactivity.d.ts`

```ts
export interface EffectOptions {
    readonly immediate?: boolean;
}
```

### `ReactiveEffect`

- Kind: interface
- Declaration module: `core/reactivity.d.ts`

```ts
export interface ReactiveEffect {
    readonly active: boolean;
    run(): void;
    dispose(): void;
}
```

### `readonly`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function readonly<T>(source: ReadonlySignal<T>): ReadonlySignal<T>;
```

### `store`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function store<T extends object>(initial: T): Store<T>;
```

### `Store`

- Kind: interface
- Declaration module: `core/reactivity.d.ts`

```ts
export interface Store<T extends object> extends ReadonlySignal<Readonly<T>> {
    set(value: T): void;
    update(updater: (current: Readonly<T>) => T): void;
    patch(patch: Partial<T>): void;
    dispose(): void;
}
```

### `subscribe`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function subscribe<T>(source: ReadonlySignal<T>, listener: SignalListener<T>): Unsubscribe;
```

### `transaction`

- Kind: const
- Declaration module: `core/reactivity.d.ts`

```ts
export declare const transaction: typeof batch;
```

### `unsubscribe`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function unsubscribe(stop: Unsubscribe): void;
```

### `untrack`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function untrack<T>(read: () => T): T;
```

### `watch`

- Kind: function
- Declaration module: `core/reactivity.d.ts`

```ts
export declare function watch<T>(source: ReadonlySignal<T>, listener: (value: T, previous: T) => void, options?: WatchOptions<T>): Unsubscribe;
```

### `WatchOptions`

- Kind: interface
- Declaration module: `core/reactivity.d.ts`

```ts
export interface WatchOptions<T> {
    readonly immediate?: boolean;
    readonly equals?: (a: T, b: T) => boolean;
}
```

### `schema`

- Kind: function
- Declaration module: `core/schema.d.ts`

```ts
export declare function schema<T extends Record<string, unknown>>(fields: SchemaShape): VeloSchema<T>;
```

### `schemaField`

- Kind: const
- Declaration module: `core/schema.d.ts`

```ts
export declare const schemaField: Readonly<{
    string: (options?: {
        readonly minLength?: number;
        readonly maxLength?: number;
        readonly pattern?: RegExp;
    }) => SchemaField<string>;
    number: (options?: {
        readonly min?: number;
        readonly max?: number;
        readonly integer?: boolean;
    }) => SchemaField<number>;
    boolean: () => SchemaField<boolean>;
    array: <T>(item: SchemaField<T>) => SchemaField<T[]>;
    unknown: () => SchemaField<unknown>;
    optional: <T>(inner: SchemaField<T>) => SchemaField<T | undefined>;
}>;
```

### `SchemaField`

- Kind: interface
- Declaration module: `core/schema.d.ts`

```ts
export interface SchemaField<T = unknown> {
    readonly validate: (value: unknown) => value is T;
    readonly optional?: boolean;
    readonly description?: string;
}
```

### `SchemaResult`

- Kind: interface
- Declaration module: `core/schema.d.ts`

```ts
export interface SchemaResult<T extends Record<string, unknown>> {
    readonly success: boolean;
    readonly data?: T;
    readonly errors: readonly {
        readonly path: string;
        readonly message: string;
    }[];
}
```

### `SchemaShape`

- Kind: type
- Declaration module: `core/schema.d.ts`

```ts
export type SchemaShape = Readonly<Record<string, SchemaField>>;
```

### `VeloSchema`

- Kind: interface
- Declaration module: `core/schema.d.ts`

```ts
export interface VeloSchema<T extends Record<string, unknown>> {
    readonly fields: SchemaShape;
    validate(value: unknown): SchemaResult<T>;
    parse(value: unknown): T;
}
```

### `batchSignals`

- Kind: function
- Declaration module: `core/signal.d.ts`

```ts
export declare function batchSignals<T>(operation: () => T): T;
```

### `ReadonlySignal`

- Kind: interface
- Declaration module: `core/signal.d.ts`

```ts
export interface ReadonlySignal<T> {
    readonly value: T;
    subscribe(listener: SignalListener<T>): Unsubscribe;
}
```

### `signal`

- Kind: const
- Declaration module: `core/signal.d.ts`

```ts
export declare const signal: typeof velo;
```

### `Signal`

- Kind: interface
- Declaration module: `core/signal.d.ts`

```ts
export interface Signal<T> extends ReadonlySignal<T> {
    value: T;
    /** Stops notifications and releases all listeners. */
    dispose(): void;
}
```

### `SignalListener`

- Kind: type
- Declaration module: `core/signal.d.ts`

```ts
export type SignalListener<T> = (value: T) => void;
```

### `Unsubscribe`

- Kind: type
- Declaration module: `core/signal.d.ts`

```ts
export type Unsubscribe = () => void;
```

### `velo`

- Kind: function
- Declaration module: `core/signal.d.ts`

```ts
export declare function velo<T>(initial: T): Signal<T>;
```

### `ReactiveTable`

- Kind: interface
- Declaration module: `core/table.d.ts`

```ts
export interface ReactiveTable<T extends TableRow> {
    readonly rows: readonly Readonly<T>[];
    insert(row: T): void;
    filter(predicate: (row: Readonly<T>, index: number) => boolean): readonly Readonly<T>[];
    subscribe(listener: TableListener<T>): Unsubscribe;
    dispose(): void;
}
```

### `table`

- Kind: function
- Declaration module: `core/table.d.ts`

```ts
export declare function table<T extends TableRow = Record<string, unknown>>(initialRows?: readonly T[]): ReactiveTable<T>;
```

### `TableListener`

- Kind: type
- Declaration module: `core/table.d.ts`

```ts
export type TableListener<T extends TableRow> = (rows: readonly Readonly<T>[]) => void;
```

### `TableRow`

- Kind: type
- Declaration module: `core/table.d.ts`

```ts
export type TableRow = object;
```

## devtools

### `enableDebug`

- Kind: function
- Declaration module: `devtools/debug.d.ts`

```ts
export declare function enableDebug(next?: boolean): () => void;
```

### `inspect`

- Kind: function
- Declaration module: `devtools/debug.d.ts`

```ts
export declare function inspect(target: unknown): import("./inspector.js").InspectionReport;
```

### `isDebugEnabled`

- Kind: function
- Declaration module: `devtools/debug.d.ts`

```ts
export declare function isDebugEnabled(): boolean;
```

### `profile`

- Kind: function
- Declaration module: `devtools/debug.d.ts`

```ts
export declare function profile(name: string): ProfileToken;
```

### `profileReport`

- Kind: function
- Declaration module: `devtools/debug.d.ts`

```ts
export declare function profileReport(): Readonly<{
    [k: string]: Readonly<{
        count: number;
        average: number;
        min: number;
        max: number;
    }>;
}>;
```

### `ProfileToken`

- Kind: interface
- Declaration module: `devtools/debug.d.ts`

```ts
export interface ProfileToken {
    readonly name: string;
    readonly startedAt: number;
    end(): number;
}
```

### `assertCapabilities`

- Kind: function
- Declaration module: `devtools/diagnostics.d.ts`

```ts
export declare function assertCapabilities(actual: readonly string[], required: readonly string[]): DiagnosticReport;
```

### `diagnoseRuntime`

- Kind: function
- Declaration module: `devtools/diagnostics.d.ts`

```ts
export declare function diagnoseRuntime(): DiagnosticReport;
```

### `Diagnostic`

- Kind: interface
- Declaration module: `devtools/diagnostics.d.ts`

```ts
export interface Diagnostic {
    readonly code: string;
    readonly severity: 'info' | 'warning' | 'error';
    readonly message: string;
    readonly detail?: unknown;
}
```

### `DiagnosticReport`

- Kind: interface
- Declaration module: `devtools/diagnostics.d.ts`

```ts
export interface DiagnosticReport {
    readonly ok: boolean;
    readonly diagnostics: readonly Diagnostic[];
}
```

### `enableDebug`

- Kind: re-export
- Declaration module: `devtools/index.d.ts`

```ts
export { enableDebug, isDebugEnabled, inspect as inspectTarget, profile, profileReport } from './debug.js';
```

### `inspectTarget`

- Kind: re-export
- Declaration module: `devtools/index.d.ts`

```ts
export { enableDebug, isDebugEnabled, inspect as inspectTarget, profile, profileReport } from './debug.js';
```

### `isDebugEnabled`

- Kind: re-export
- Declaration module: `devtools/index.d.ts`

```ts
export { enableDebug, isDebugEnabled, inspect as inspectTarget, profile, profileReport } from './debug.js';
```

### `profile`

- Kind: re-export
- Declaration module: `devtools/index.d.ts`

```ts
export { enableDebug, isDebugEnabled, inspect as inspectTarget, profile, profileReport } from './debug.js';
```

### `profileReport`

- Kind: re-export
- Declaration module: `devtools/index.d.ts`

```ts
export { enableDebug, isDebugEnabled, inspect as inspectTarget, profile, profileReport } from './debug.js';
```

### `inspect`

- Kind: function
- Declaration module: `devtools/inspector.d.ts`

```ts
export declare function inspect(value: unknown): InspectionReport;
```

### `Inspectable`

- Kind: interface
- Declaration module: `devtools/inspector.d.ts`

```ts
export interface Inspectable {
    readonly id?: string;
    readonly name?: string;
    readonly status?: string;
    readonly capabilities?: readonly string[];
}
```

### `InspectionReport`

- Kind: interface
- Declaration module: `devtools/inspector.d.ts`

```ts
export interface InspectionReport {
    readonly inspectedAt: number;
    readonly count: number;
    readonly items: readonly Readonly<Record<string, unknown>>[];
}
```

### `snapshot`

- Kind: function
- Declaration module: `devtools/inspector.d.ts`

```ts
export declare function snapshot<T>(value: T): T;
```

### `createLogger`

- Kind: function
- Declaration module: `devtools/logger.d.ts`

```ts
export declare function createLogger(options?: {
    readonly capacity?: number;
    readonly sink?: (record: LogRecord) => void;
    readonly minimumLevel?: LogLevel;
}): Logger;
```

### `Logger`

- Kind: interface
- Declaration module: `devtools/logger.d.ts`

```ts
export interface Logger {
    log(level: LogLevel, message: string, data?: unknown): void;
    debug(message: string, data?: unknown): void;
    info(message: string, data?: unknown): void;
    warn(message: string, data?: unknown): void;
    error(message: string, data?: unknown): void;
    records(): readonly LogRecord[];
    clear(): void;
}
```

### `LogLevel`

- Kind: type
- Declaration module: `devtools/logger.d.ts`

```ts
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
```

### `LogRecord`

- Kind: interface
- Declaration module: `devtools/logger.d.ts`

```ts
export interface LogRecord {
    readonly level: LogLevel;
    readonly message: string;
    readonly timestamp: number;
    readonly data?: unknown;
}
```

### `ProfileEntry`

- Kind: interface
- Declaration module: `devtools/profiler.d.ts`

```ts
export interface ProfileEntry {
    readonly name: string;
    readonly calls: number;
    readonly totalMs: number;
    readonly averageMs: number;
    readonly maxMs: number;
}
```

### `Profiler`

- Kind: class
- Declaration module: `devtools/profiler.d.ts`

```ts
export declare class Profiler {
    #private;
    profile<T>(name: string, work: () => T | Promise<T>): Promise<T>;
    report(): readonly ProfileEntry[];
    clear(): void;
}
```

## events

### `Emitter`

- Kind: class
- Declaration module: `events/emitter.d.ts`

```ts
export declare class Emitter<TEvents extends EventMap = EventMap> {
    #private;
    on<K extends keyof TEvents>(type: K, listener: EventListener<TEvents[K]>): () => void;
    once<K extends keyof TEvents>(type: K, listener: EventListener<TEvents[K]>): () => void;
    off<K extends keyof TEvents>(type: K, listener: EventListener<TEvents[K]>): boolean;
    emit<K extends keyof TEvents>(type: K, payload: TEvents[K]): void;
    clear(type?: keyof TEvents): void;
    listenerCount(type: keyof TEvents): number;
}
```

### `EventListener`

- Kind: type
- Declaration module: `events/emitter.d.ts`

```ts
export type EventListener<T> = (payload: T) => void;
```

### `EventMap`

- Kind: type
- Declaration module: `events/emitter.d.ts`

```ts
export type EventMap = Record<string, unknown>;
```

### `composeDisposables`

- Kind: function
- Declaration module: `events/listener.d.ts`

```ts
export declare function composeDisposables(...items: readonly Disposable[]): Disposable;
```

### `Disposable`

- Kind: interface
- Declaration module: `events/listener.d.ts`

```ts
export interface Disposable {
    dispose(): void;
}
```

### `listen`

- Kind: function
- Declaration module: `events/listener.d.ts`

```ts
export declare function listen<T extends EventTarget, K extends string>(target: T, type: K, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions | boolean): Disposable;
```

## geometry

### `constrain`

- Kind: re-export
- Declaration module: `geometry/index.d.ts`

```ts
export { constrain } from '../core/constrain.js';
```

### `area`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function area(bounds: Rect): number;
```

### `center`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function center(bounds: Rect): Point2D;
```

### `constrainPoint`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function constrainPoint(p: Point2D, bounds: Rect): Point2D;
```

### `containsPoint`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function containsPoint(bounds: Rect, p: Point2D): boolean;
```

### `intersects`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function intersects(a: Rect, b: Rect): boolean;
```

### `point`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function point(x: number, y: number): Point2D;
```

### `Point2D`

- Kind: interface
- Declaration module: `geometry/shape.d.ts`

```ts
export interface Point2D {
    readonly x: number;
    readonly y: number;
}
```

### `rect`

- Kind: function
- Declaration module: `geometry/shape.d.ts`

```ts
export declare function rect(x: number, y: number, width: number, height: number): Rect;
```

### `Rect`

- Kind: interface
- Declaration module: `geometry/shape.d.ts`

```ts
export interface Rect {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
}
```

### `shape`

- Kind: const
- Declaration module: `geometry/shape.d.ts`

```ts
export declare const shape: Readonly<{
    point: typeof point;
    rect: typeof rect;
    containsPoint: typeof containsPoint;
    intersects: typeof intersects;
    area: typeof area;
    center: typeof center;
}>;
```

## index.d.ts

### `add`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `applyMatrix`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `applyVariation`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { variation, variants, createVariation, mergeVariations, resolveVariation, applyVariation } from './variations/index.js';
```

### `area`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `center`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `chain`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { chain, repeatTask, repeat, loop } from './sequences/index.js';
```

### `containsPoint`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `createVariation`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { variation, variants, createVariation, mergeVariations, resolveVariation, applyVariation } from './variations/index.js';
```

### `cross`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `differentiate`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `divide`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `dot`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `identity`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `integrate`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `integrateArray`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `integratePosition`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `integrateScalar`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `integrateVelocity`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `interpolateVector`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `intersects`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `lerpVector`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `loop`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { chain, repeatTask, repeat, loop } from './sequences/index.js';
```

### `matrix`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `MAX_VECTOR_DIMENSIONS`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `mergeVariations`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { variation, variants, createVariation, mergeVariations, resolveVariation, applyVariation } from './variations/index.js';
```

### `multiply`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `multiplyMatrices`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `normalizeVector`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { magnitude as vectorMagnitude, distance as vectorDistance, normalizeVector, scaleVector as vectorScale } from './nd/vector.js';
```

### `point`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `project`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `rect`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `reflect`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `repeat`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { chain, repeatTask, repeat, loop } from './sequences/index.js';
```

### `repeatTask`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { chain, repeatTask, repeat, loop } from './sequences/index.js';
```

### `resolveVariation`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { variation, variants, createVariation, mergeVariations, resolveVariation, applyVariation } from './variations/index.js';
```

### `rotate`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `rotation2D`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `scale2D`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `shape`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { shape, point, rect, containsPoint, intersects, area, center } from './geometry/index.js';
```

### `subtract`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `translate`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `translation2D`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `transpose`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `variants`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { variation, variants, createVariation, mergeVariations, resolveVariation, applyVariation } from './variations/index.js';
```

### `variation`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { variation, variants, createVariation, mergeVariations, resolveVariation, applyVariation } from './variations/index.js';
```

### `vc`

- Kind: const
- Declaration module: `index.d.ts`

```ts
export declare const vc: Readonly<{
    math: Readonly<{
        velo: typeof core.velo;
        signal: typeof core.velo;
        batchSignals: typeof core.batchSignals;
        computed: typeof core.computed;
        clamp: typeof core.clamp;
        lerp: typeof core.lerp;
        inverseLerp: typeof core.inverseLerp;
        interpolate: typeof core.interpolate;
        normalize: typeof core.normalize;
        remap: typeof core.remap;
        min: typeof core.min;
        max: typeof core.max;
        sum: typeof core.sum;
        average: typeof core.average;
        median: typeof core.median;
        variance: typeof core.variance;
        standardDeviation: typeof core.standardDeviation;
        radians: typeof core.radians;
        degrees: typeof core.degrees;
        roundTo: typeof core.roundTo;
        smoothstep: typeof core.smoothstep;
        smootherstep: typeof core.smootherstep;
        approximately: typeof core.approximately;
        withinRange: typeof core.withinRange;
        distance: typeof core.distance;
        magnitude: typeof core.magnitude;
        ifElse: typeof core.ifElse;
        table: typeof core.table;
        constrain: typeof core.constrain;
        effect: typeof core.effect;
        watch: typeof core.watch;
        readonly: typeof core.readonly;
        untrack: typeof core.untrack;
        derive: typeof core.derive;
        store: typeof core.store;
        createStore: typeof core.store;
        subscribe: typeof core.subscribe;
        unsubscribe: typeof core.unsubscribe;
        batch: typeof core.batch;
        transaction: typeof core.batch;
        schema: typeof core.schema;
        schemaField: Readonly<{
            string: (options?: {
                readonly minLength?: number;
                readonly maxLength?: number;
                readonly pattern?: RegExp;
            }) => core.SchemaField<string>;
            number: (options?: {
                readonly min?: number;
                readonly max?: number;
                readonly integer?: boolean;
            }) => core.SchemaField<number>;
            boolean: () => core.SchemaField<boolean>;
            array: <T>(item: core.SchemaField<T>) => core.SchemaField<T[]>;
            unknown: () => core.SchemaField<unknown>;
            optional: <T>(inner: core.SchemaField<T>) => core.SchemaField<T | undefined>;
        }>;
    }>;
    strings: Readonly<{
        formatNumber(value: number, options?: strings.FormatOptions): string;
        titleCase(value: string): string;
        camelCase(value: string): string;
        kebabCase(value: string): string;
        truncate(value: string, limit: number, suffix?: string): string;
        escapeRegExp(value: string): string;
        slugify(value: string): string;
        tokenize(value: string): strings.StringToken[];
        words(value: string): string[];
        replaceAll(value: string, search: string, replacement: string): string;
        stripControlCharacters(value: string): string;
        transform: Readonly<{
            camelCase: typeof strings.camelCase;
            kebabCase: typeof strings.kebabCase;
            slugify: typeof strings.slugify;
            titleCase: typeof strings.titleCase;
        }>;
    }>;
    collections: Readonly<{
        unique<T>(values: readonly T[]): T[];
        chunk<T>(values: readonly T[], size: number): T[][];
        groupBy<T, K extends PropertyKey>(values: readonly T[], keyOf: (value: T, index: number) => K): Map<K, T[]>;
        partition<T>(values: readonly T[], predicate: (value: T, index: number) => boolean): [T[], T[]];
        shuffle<T>(values: readonly T[], random?: () => number): T[];
        range(start: number, end: number, step?: number): number[];
        zip<T, U>(left: readonly T[], right: readonly U[]): Array<readonly [T, U]>;
        isPlainObject(value: unknown): value is Record<string, unknown>;
        deepClone<T>(value: T): T;
        deepFreeze<T>(value: T): Readonly<T>;
        pick<T extends object, K extends keyof T>(source: T, keys: readonly K[]): Pick<T, K>;
        omit<T extends object, K extends keyof T>(source: T, keys: readonly K[]): Omit<T, K>;
        mergeDeep<T extends Record<string, unknown>>(target: T, source: Partial<T>): T;
    }>;
    events: Readonly<{
        Emitter: typeof events.Emitter;
        listen<T extends EventTarget, K extends string>(target: T, type: K, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions | boolean): events.Disposable;
        composeDisposables(...items: readonly events.Disposable[]): events.Disposable;
    }>;
    vec: Readonly<{
        nd: typeof nd.vecND;
        from: typeof nd.vectorFrom;
        sparse: typeof nd.sparseVector;
    }>;
    nd: Readonly<{
        rotate: typeof nd.rotate;
        translate: typeof nd.translate;
        scale: typeof nd.scale;
        vecND(dimensions: number, fill?: number): nd.NDVector;
        vectorFrom(values: ArrayLike<number>): nd.NDVector;
        sparseVector(options: nd.SparseVectorOptions): nd.SparseNDVector;
        add(a: nd.NDVector, b: nd.NDVector): nd.NDVector;
        subtract(a: nd.NDVector, b: nd.NDVector): nd.NDVector;
        multiply(a: nd.NDVector, b: nd.NDVector | number): nd.NDVector;
        divide(a: nd.NDVector, b: nd.NDVector | number): nd.NDVector;
        dot(a: nd.NDVector, b: nd.NDVector): number;
        cross(a: nd.NDVector, b: nd.NDVector): nd.NDVector;
        magnitude(vector: nd.NDVector): number;
        distance(a: nd.NDVector, b: nd.NDVector): number;
        normalizeVector(vector: nd.NDVector): nd.NDVector;
        lerpVector(a: nd.NDVector, b: nd.NDVector, progress: number): nd.NDVector;
        interpolateVector(stops: readonly nd.NDVector[], progress: number): nd.NDVector;
        project(vector: nd.NDVector, onto: nd.NDVector): nd.NDVector;
        reflect(vector: nd.NDVector, normal: nd.NDVector): nd.NDVector;
        scaleVector(vector: nd.NDVector, scalar: number): nd.NDVector;
        vec1(x?: number): nd.NDVector;
        vec2(x?: number, y?: number): nd.NDVector;
        vec3(x?: number, y?: number, z?: number): nd.NDVector;
        vec4(x?: number, y?: number, z?: number, w?: number): nd.NDVector;
        MAX_VECTOR_DIMENSIONS: 1000000;
        vec: Readonly<{
            nd: typeof nd.vecND;
            from: typeof nd.vectorFrom;
            sparse: typeof nd.sparseVector;
        }>;
        integrateVelocity(velocity: nd.NDVector, acceleration: nd.NDVector, dt: number): nd.NDVector;
        integratePosition(position: nd.NDVector, velocity: nd.NDVector, dt: number): nd.NDVector;
        integrate(position: nd.NDVector, velocity: nd.NDVector, acceleration: nd.NDVector, dt: number): {
            readonly position: nd.NDVector;
            readonly velocity: nd.NDVector;
        };
        differentiate(previous: nd.NDVector, current: nd.NDVector, dt: number): nd.NDVector;
        integrateScalar(value: number, rate: number, dt: number): number;
        integrateSamples(samples: readonly number[], dt: number, initial?: number): number[];
        integrateArray: (values: readonly number[]) => nd.NDVector;
        matrix(rows: number, columns: number, fill?: number): number[][];
        identity(size: number): number[][];
        transpose(value: nd.Matrix): number[][];
        multiplyMatrices(a: nd.Matrix, b: nd.Matrix): number[][];
        applyMatrix(value: nd.Matrix, vector: readonly number[]): number[];
        rotation2D(radians: number): number[][];
        translation2D(x: number, y: number): number[][];
        scale2D(x: number, y?: number): number[][];
        transform: Readonly<{
            matrix: typeof nd.matrix;
            identity: typeof nd.identity;
            transpose: typeof nd.transpose;
            multiply: typeof nd.multiplyMatrices;
            apply: typeof nd.applyMatrix;
            rotate: typeof nd.rotation2D;
            translate: typeof nd.translation2D;
            scale: typeof nd.scale2D;
        }>;
    }>;
    physics: Readonly<{
        acceleration: typeof physics.acceleration;
        position: typeof physics.position;
        displacement: typeof physics.displacement;
        estimateVelocity: typeof physics.estimateVelocity;
        scalarVelocity: typeof physics.scalarVelocity;
        scalarAcceleration: typeof physics.scalarAcceleration;
        vectorFromKinematics: typeof physics.vectorFromKinematics;
        calculateVelocity: typeof physics.calculateVelocity;
        integrateVelocity: typeof nd.integrateVelocity;
        integratePosition: typeof nd.integratePosition;
        velocityTracker: typeof physics.velocityTracker;
        velocity: typeof physics.velocityTracker;
        force(options: physics.ForceOptions): nd.NDVector;
        mass(forceValue: nd.NDVector, accelerationValue: nd.NDVector, epsilon?: number): number;
        gravity(dimensions?: number, magnitude?: number, axis?: number): nd.NDVector;
        momentum(massValue: number, velocityValue: nd.NDVector): nd.NDVector;
        impulse(forceValue: nd.NDVector, seconds: number): nd.NDVector;
        damping(value: number, coefficient: number, dt: number): number;
        friction(velocity: nd.NDVector, coefficient: number, dt: number): nd.NDVector;
        inertia(velocity: nd.NDVector, frictionCoefficient: number, dt: number): nd.NDVector;
        kineticEnergy(mass: number, velocity: nd.NDVector): number;
        spring(config?: physics.SpringConfig): physics.SpringController;
        createBody(options?: physics.BodyOptions): physics.PhysicsBody;
        createSimulation(): physics.Simulation;
    }>;
    motion: Readonly<{
        MotionAdapter: typeof motion.MotionAdapter;
        V: typeof motion.V;
        NativeDriver: typeof motion.NativeDriver;
        MotionSequence: typeof motion.MotionSequence;
        sequence: typeof motion.sequence;
        wait: typeof motion.wait;
        parallel: typeof motion.parallel;
        serial: typeof motion.serial;
        callbackStep: typeof motion.callbackStep;
        conditionalStep: typeof motion.conditionalStep;
        MotionTimeline: typeof motion.MotionTimeline;
        ease: Readonly<{
            linear: motion.EasingFunction;
            easeIn: motion.EasingFunction;
            easeOut: motion.EasingFunction;
            easeInOut: motion.EasingFunction;
            cubicIn: motion.EasingFunction;
            cubicOut: motion.EasingFunction;
            cubicInOut: motion.EasingFunction;
            backOut: motion.EasingFunction;
            elasticOut: motion.EasingFunction;
            bounceOut: motion.EasingFunction;
        }>;
        cubicBezier: typeof motion.cubicBezier;
        resolveEasing: typeof motion.resolveEasing;
        keyframes: typeof motion.keyframes;
        frame: typeof motion.frame;
        frames: typeof motion.keyframes;
        transition: typeof motion.transition;
        transitions: Readonly<{
            instant: Readonly<{
                duration: 0;
                easing: "linear";
            }>;
            fast: Readonly<{
                duration: 140;
                easing: "ease-out";
            }>;
            standard: Readonly<{
                duration: 240;
                easing: "ease-in-out";
            }>;
            expressive: Readonly<{
                duration: 420;
                easing: "cubic-out";
            }>;
            gentle: Readonly<{
                duration: 600;
                easing: "ease-in-out";
            }>;
        }>;
        stagger: typeof motion.stagger;
        pacing: Readonly<{
            stagger: typeof motion.stagger;
            delay: typeof motion.delay;
        }>;
        pace: Readonly<{
            stagger: typeof motion.stagger;
            delay: typeof motion.delay;
        }>;
        delay: typeof motion.delay;
        animate: typeof motion.animate;
        animation: typeof motion.animate;
        createAnimation: typeof motion.animate;
    }>;
    motionDriver: Readonly<{
        createMotionDriver(name: string, animate: motionDriver.ExternalAnimate, animateKeyframes?: motionDriver.ExternalAnimateKeyframes): motion.MotionDriver;
        MotionDriverAdapter(animate: motionDriver.ExternalAnimate, name?: string): motion.MotionDriver;
        bindMotion(driver: motion.MotionDriver): motion.MotionDriver;
        bindAnimate(animate: motionDriver.ExternalAnimate, name?: string): motion.MotionDriver;
        MotionComponentAdapter: (component: unknown) => Readonly<{
            kind: string;
            component: unknown;
        }>;
        MotionValueAdapter: (value: unknown) => Readonly<{
            kind: string;
            value: unknown;
        }>;
        MotionTimelineAdapter: (timeline: unknown) => Readonly<{
            kind: string;
            timeline: unknown;
        }>;
    }>;
    adapters: Readonly<{
        bind: typeof adapters.bind;
        adapt: typeof adapters.bind;
        AdapterRegistry: typeof adapters.AdapterRegistry;
        createAdapter: typeof adapters.createAdapter;
        AdapterResolver: typeof adapters.AdapterResolver;
        AdapterCapabilities: Readonly<{
            readonly animation: "animation";
            readonly timeline: "timeline";
            readonly sequence: "sequence";
            readonly gestures: "gestures";
            readonly keyboard: "keyboard";
            readonly focus: "focus";
            readonly reducedMotion: "reduced-motion";
            readonly subscriptions: "subscriptions";
            readonly physics: "physics";
            readonly rendering: "rendering";
            readonly diagnostics: "diagnostics";
        }>;
        hasCapabilities: typeof adapters.hasCapabilities;
        missingCapabilities: typeof adapters.missingCapabilities;
        HookAdapter: typeof adapters.HookAdapter;
        FunctionAdapter: typeof adapters.FunctionAdapter;
        ReactAdapter: typeof adapters.ReactAdapter;
        AriaAdapter: typeof adapters.AriaAdapter;
        DOMAdapter: typeof adapters.DOMAdapter;
        PhysicsAdapter: typeof adapters.PhysicsAdapter;
        RendererAdapter: typeof adapters.RendererAdapter;
        Adapter: typeof adapters.Adapter;
        registerAdapter: typeof adapters.registerAdapter;
        unregisterAdapter: typeof adapters.unregisterAdapter;
        resolveAdapter: typeof adapters.resolveAdapter;
        defaultAdapterRegistry: adapters.AdapterRegistry<adapters.VelocexAdapter<unknown, unknown>>;
        createNamespaceBridge: typeof adapters.createNamespaceBridge;
    }>;
    geometry: Readonly<{
        constrain: typeof core.constrain;
        point(x: number, y: number): geometry.Point2D;
        rect(x: number, y: number, width: number, height: number): geometry.Rect;
        containsPoint(bounds: geometry.Rect, p: geometry.Point2D): boolean;
        intersects(a: geometry.Rect, b: geometry.Rect): boolean;
        constrainPoint(p: geometry.Point2D, bounds: geometry.Rect): geometry.Point2D;
        area(bounds: geometry.Rect): number;
        center(bounds: geometry.Rect): geometry.Point2D;
        shape: Readonly<{
            point: typeof geometry.point;
            rect: typeof geometry.rect;
            containsPoint: typeof geometry.containsPoint;
            intersects: typeof geometry.intersects;
            area: typeof geometry.area;
            center: typeof geometry.center;
        }>;
    }>;
    interaction: Readonly<{
        installFocusVisible: typeof interaction.installFocusVisible;
        bindPress(element: HTMLElement, options: interaction.PressOptions): interaction.GestureBinding;
        bindHover(element: HTMLElement, onChange: (hovered: boolean, event: PointerEvent) => void): interaction.GestureBinding;
        bindDrag(element: HTMLElement, options?: interaction.DragOptions): interaction.GestureBinding;
        bindSwipe(element: HTMLElement, options: interaction.SwipeOptions): interaction.GestureBinding;
        gesture: Readonly<{
            press: typeof interaction.bindPress;
            hover: typeof interaction.bindHover;
            drag: typeof interaction.bindDrag;
            swipe: typeof interaction.bindSwipe;
        }>;
        getFocusable(container: ParentNode, selector?: string): HTMLElement[];
        focusFirst(container: ParentNode): boolean;
        focusLast(container: ParentNode): boolean;
        RovingFocusManager: typeof interaction.RovingFocusManager;
        reducedMotion(): interaction.ReducedMotionPreference;
        prefersReducedMotion(): boolean;
        announce(message: string, options?: {
            readonly politeness?: "polite" | "assertive";
            readonly root?: HTMLElement;
        }): () => void;
        isFocusVisible(element: HTMLElement): boolean;
        setInert(element: HTMLElement, inert: boolean): void;
    }>;
    ui: Readonly<{
        fade(from?: number, to?: number): readonly [motion.MotionState, motion.MotionState];
        slide(axis?: "x" | "y", distance?: number): readonly [motion.MotionState, motion.MotionState];
        scale(from?: number, to?: number): readonly [motion.MotionState, motion.MotionState];
        staggerStates<T>(items: readonly T[], interval: number, createState: (item: T, index: number) => motion.MotionState): readonly {
            readonly item: T;
            readonly index: number;
            readonly delay: number;
            readonly state: motion.MotionState;
        }[];
        createDisclosure(initial?: boolean): ui.DisclosureModel;
        createTabsModel(ids: readonly string[], initial?: string | undefined): ui.TabsModel;
        createSliderModel(options: {
            min: number;
            max: number;
            value?: number;
            step?: number;
        }): ui.SliderModel;
        createTransition(from: motion.MotionState, to: motion.MotionState, config?: motion.MotionConfig): ui.UITransition;
        enterExit(enter: motion.MotionState, exit: motion.MotionState, config?: motion.MotionConfig): {
            readonly enter: ui.UITransition;
            readonly exit: ui.UITransition;
        };
    }>;
    performance: Readonly<{
        createFrameScheduler(): performanceTools.FrameScheduler;
        lruCache<K, V>(limit?: number): performanceTools.MemoCache<K, V>;
        memoize<A extends readonly unknown[], R>(fn: (...args: A) => R, keyOf?: (...args: A) => unknown, limit?: number): (...args: A) => R;
        measure<T>(name: string, operation: () => T): {
            readonly value: T;
            readonly measurement: performanceTools.Measurement;
        };
        measureAsync<T>(name: string, operation: () => Promise<T>): Promise<{
            readonly value: T;
            readonly measurement: performanceTools.Measurement;
        }>;
        createProfiler(): {
            record(name: string, durationMs: number): void;
            report(): Readonly<{
                [k: string]: Readonly<{
                    count: number;
                    average: number;
                    min: number;
                    max: number;
                }>;
            }>;
            clear(): void;
        };
    }>;
    debug: Readonly<{
        enable: typeof devtools.enableDebug;
        inspect: typeof devtools.inspectTarget;
        profile: typeof devtools.profile;
        profileReport: typeof devtools.profileReport;
        enableDebug: typeof devtools.enableDebug;
        isDebugEnabled: typeof devtools.isDebugEnabled;
        inspectTarget: typeof devtools.inspectTarget;
        createLogger(options?: {
            readonly capacity?: number;
            readonly sink?: (record: devtools.LogRecord) => void;
            readonly minimumLevel?: devtools.LogLevel;
        }): devtools.Logger;
        snapshot<T>(value: T): T;
        diagnoseRuntime(): devtools.DiagnosticReport;
        assertCapabilities(actual: readonly string[], required: readonly string[]): devtools.DiagnosticReport;
        Profiler: typeof devtools.Profiler;
    }>;
    bind: typeof adapters.bind;
    adapt: typeof adapters.bind;
    AdapterRegistry: typeof adapters.AdapterRegistry;
    createAdapter: typeof adapters.createAdapter;
    AdapterResolver: typeof adapters.AdapterResolver;
    AdapterCapabilities: Readonly<{
        readonly animation: "animation";
        readonly timeline: "timeline";
        readonly sequence: "sequence";
        readonly gestures: "gestures";
        readonly keyboard: "keyboard";
        readonly focus: "focus";
        readonly reducedMotion: "reduced-motion";
        readonly subscriptions: "subscriptions";
        readonly physics: "physics";
        readonly rendering: "rendering";
        readonly diagnostics: "diagnostics";
    }>;
    hasCapabilities: typeof adapters.hasCapabilities;
    missingCapabilities: typeof adapters.missingCapabilities;
    HookAdapter: typeof adapters.HookAdapter;
    FunctionAdapter: typeof adapters.FunctionAdapter;
    ReactAdapter: typeof adapters.ReactAdapter;
    AriaAdapter: typeof adapters.AriaAdapter;
    DOMAdapter: typeof adapters.DOMAdapter;
    PhysicsAdapter: typeof adapters.PhysicsAdapter;
    RendererAdapter: typeof adapters.RendererAdapter;
    Adapter: typeof adapters.Adapter;
    registerAdapter: typeof adapters.registerAdapter;
    unregisterAdapter: typeof adapters.unregisterAdapter;
    resolveAdapter: typeof adapters.resolveAdapter;
    defaultAdapterRegistry: adapters.AdapterRegistry<adapters.VelocexAdapter<unknown, unknown>>;
    createNamespaceBridge: typeof adapters.createNamespaceBridge;
    MotionAdapter: typeof motion.MotionAdapter;
    V: typeof motion.V;
    NativeDriver: typeof motion.NativeDriver;
    MotionSequence: typeof motion.MotionSequence;
    sequence: typeof motion.sequence;
    wait: typeof motion.wait;
    parallel: typeof motion.parallel;
    serial: typeof motion.serial;
    callbackStep: typeof motion.callbackStep;
    conditionalStep: typeof motion.conditionalStep;
    MotionTimeline: typeof motion.MotionTimeline;
    ease: Readonly<{
        linear: motion.EasingFunction;
        easeIn: motion.EasingFunction;
        easeOut: motion.EasingFunction;
        easeInOut: motion.EasingFunction;
        cubicIn: motion.EasingFunction;
        cubicOut: motion.EasingFunction;
        cubicInOut: motion.EasingFunction;
        backOut: motion.EasingFunction;
        elasticOut: motion.EasingFunction;
        bounceOut: motion.EasingFunction;
    }>;
    cubicBezier: typeof motion.cubicBezier;
    resolveEasing: typeof motion.resolveEasing;
    keyframes: typeof motion.keyframes;
    frame: typeof motion.frame;
    frames: typeof motion.keyframes;
    transition: typeof motion.transition;
    transitions: Readonly<{
        instant: Readonly<{
            duration: 0;
            easing: "linear";
        }>;
        fast: Readonly<{
            duration: 140;
            easing: "ease-out";
        }>;
        standard: Readonly<{
            duration: 240;
            easing: "ease-in-out";
        }>;
        expressive: Readonly<{
            duration: 420;
            easing: "cubic-out";
        }>;
        gentle: Readonly<{
            duration: 600;
            easing: "ease-in-out";
        }>;
    }>;
    stagger: typeof motion.stagger;
    pacing: Readonly<{
        stagger: typeof motion.stagger;
        delay: typeof motion.delay;
    }>;
    pace: Readonly<{
        stagger: typeof motion.stagger;
        delay: typeof motion.delay;
    }>;
    delay: typeof motion.delay;
    animate: typeof motion.animate;
    animation: typeof motion.animate;
    createAnimation: typeof motion.animate;
    acceleration: typeof physics.acceleration;
    position: typeof physics.position;
    displacement: typeof physics.displacement;
    estimateVelocity: typeof physics.estimateVelocity;
    scalarVelocity: typeof physics.scalarVelocity;
    scalarAcceleration: typeof physics.scalarAcceleration;
    vectorFromKinematics: typeof physics.vectorFromKinematics;
    calculateVelocity: typeof physics.calculateVelocity;
    integrateVelocity: typeof nd.integrateVelocity;
    integratePosition: typeof nd.integratePosition;
    velocityTracker: typeof physics.velocityTracker;
    velocity: typeof physics.velocityTracker;
    force(options: physics.ForceOptions): nd.NDVector;
    mass(forceValue: nd.NDVector, accelerationValue: nd.NDVector, epsilon?: number): number;
    gravity(dimensions?: number, magnitude?: number, axis?: number): nd.NDVector;
    momentum(massValue: number, velocityValue: nd.NDVector): nd.NDVector;
    impulse(forceValue: nd.NDVector, seconds: number): nd.NDVector;
    damping(value: number, coefficient: number, dt: number): number;
    friction(velocity: nd.NDVector, coefficient: number, dt: number): nd.NDVector;
    inertia(velocity: nd.NDVector, frictionCoefficient: number, dt: number): nd.NDVector;
    kineticEnergy(mass: number, velocity: nd.NDVector): number;
    spring(config?: physics.SpringConfig): physics.SpringController;
    createBody(options?: physics.BodyOptions): physics.PhysicsBody;
    createSimulation(): physics.Simulation;
    velo: typeof core.velo;
    signal: typeof core.velo;
    batchSignals: typeof core.batchSignals;
    computed: typeof core.computed;
    clamp: typeof core.clamp;
    lerp: typeof core.lerp;
    inverseLerp: typeof core.inverseLerp;
    interpolate: typeof core.interpolate;
    normalize: typeof core.normalize;
    remap: typeof core.remap;
    min: typeof core.min;
    max: typeof core.max;
    sum: typeof core.sum;
    average: typeof core.average;
    median: typeof core.median;
    variance: typeof core.variance;
    standardDeviation: typeof core.standardDeviation;
    radians: typeof core.radians;
    degrees: typeof core.degrees;
    roundTo: typeof core.roundTo;
    smoothstep: typeof core.smoothstep;
    smootherstep: typeof core.smootherstep;
    approximately: typeof core.approximately;
    withinRange: typeof core.withinRange;
    distance: typeof core.distance;
    magnitude: typeof core.magnitude;
    ifElse: typeof core.ifElse;
    table: typeof core.table;
    constrain: typeof core.constrain;
    effect: typeof core.effect;
    watch: typeof core.watch;
    readonly: typeof core.readonly;
    untrack: typeof core.untrack;
    derive: typeof core.derive;
    store: typeof core.store;
    createStore: typeof core.store;
    subscribe: typeof core.subscribe;
    unsubscribe: typeof core.unsubscribe;
    batch: typeof core.batch;
    transaction: typeof core.batch;
    schema: typeof core.schema;
    schemaField: Readonly<{
        string: (options?: {
            readonly minLength?: number;
            readonly maxLength?: number;
            readonly pattern?: RegExp;
        }) => core.SchemaField<string>;
        number: (options?: {
            readonly min?: number;
            readonly max?: number;
            readonly integer?: boolean;
        }) => core.SchemaField<number>;
        boolean: () => core.SchemaField<boolean>;
        array: <T>(item: core.SchemaField<T>) => core.SchemaField<T[]>;
        unknown: () => core.SchemaField<unknown>;
        optional: <T>(inner: core.SchemaField<T>) => core.SchemaField<T | undefined>;
    }>;
}>;
```

### `vec`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vec1`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vec2`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vec3`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vec4`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vecND`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vectorDistance`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { magnitude as vectorMagnitude, distance as vectorDistance, normalizeVector, scaleVector as vectorScale } from './nd/vector.js';
```

### `vectorFrom`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { MAX_VECTOR_DIMENSIONS, vec, vecND, vectorFrom, vec1, vec2, vec3, vec4, add, subtract, multiply, divide, dot, cross, lerpVector, interpolateVector, project, reflect, integrate, integrateArray, integrateScalar, integrateVelocity, integratePosition, differentiate, matrix, identity, transpose, multiplyMatrices, applyMatrix, rotation2D, translation2D, scale2D, rotate, translate } from './nd/index.js';
```

### `vectorMagnitude`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { magnitude as vectorMagnitude, distance as vectorDistance, normalizeVector, scaleVector as vectorScale } from './nd/vector.js';
```

### `vectorScale`

- Kind: re-export
- Declaration module: `index.d.ts`

```ts
export { magnitude as vectorMagnitude, distance as vectorDistance, normalizeVector, scaleVector as vectorScale } from './nd/vector.js';
```

## interaction

### `announce`

- Kind: function
- Declaration module: `interaction/accessibility.d.ts`

```ts
export declare function announce(message: string, options?: {
    readonly politeness?: 'polite' | 'assertive';
    readonly root?: HTMLElement;
}): () => void;
```

### `isFocusVisible`

- Kind: function
- Declaration module: `interaction/accessibility.d.ts`

```ts
export declare function isFocusVisible(element: HTMLElement): boolean;
```

### `prefersReducedMotion`

- Kind: function
- Declaration module: `interaction/accessibility.d.ts`

```ts
export declare function prefersReducedMotion(): boolean;
```

### `reducedMotion`

- Kind: function
- Declaration module: `interaction/accessibility.d.ts`

```ts
export declare function reducedMotion(): ReducedMotionPreference;
```

### `ReducedMotionPreference`

- Kind: interface
- Declaration module: `interaction/accessibility.d.ts`

```ts
export interface ReducedMotionPreference {
    readonly matches: boolean;
    subscribe(listener: (matches: boolean) => void): () => void;
}
```

### `setInert`

- Kind: function
- Declaration module: `interaction/accessibility.d.ts`

```ts
export declare function setInert(element: HTMLElement, inert: boolean): void;
```

### `installFocusVisible`

- Kind: function
- Declaration module: `interaction/focus-visible.d.ts`

```ts
export declare function installFocusVisible(root?: Document | HTMLElement): () => void;
```

### `bindDrag`

- Kind: function
- Declaration module: `interaction/gestures.d.ts`

```ts
export declare function bindDrag(element: HTMLElement, options?: DragOptions): GestureBinding;
```

### `bindHover`

- Kind: function
- Declaration module: `interaction/gestures.d.ts`

```ts
export declare function bindHover(element: HTMLElement, onChange: (hovered: boolean, event: PointerEvent) => void): GestureBinding;
```

### `bindPress`

- Kind: function
- Declaration module: `interaction/gestures.d.ts`

```ts
export declare function bindPress(element: HTMLElement, options: PressOptions): GestureBinding;
```

### `bindSwipe`

- Kind: function
- Declaration module: `interaction/gestures.d.ts`

```ts
export declare function bindSwipe(element: HTMLElement, options: SwipeOptions): GestureBinding;
```

### `DragOptions`

- Kind: interface
- Declaration module: `interaction/gestures.d.ts`

```ts
export interface DragOptions {
    readonly threshold?: number;
    readonly onStart?: (point: DragPoint, event: PointerEvent) => void;
    readonly onMove?: (point: DragPoint, event: PointerEvent) => void;
    readonly onEnd?: (point: DragPoint, event: PointerEvent) => void;
}
```

### `DragPoint`

- Kind: interface
- Declaration module: `interaction/gestures.d.ts`

```ts
export interface DragPoint {
    readonly x: number;
    readonly y: number;
    readonly dx: number;
    readonly dy: number;
}
```

### `gesture`

- Kind: const
- Declaration module: `interaction/gestures.d.ts`

```ts
export declare const gesture: Readonly<{
    press: typeof bindPress;
    hover: typeof bindHover;
    drag: typeof bindDrag;
    swipe: typeof bindSwipe;
}>;
```

### `GestureBinding`

- Kind: interface
- Declaration module: `interaction/gestures.d.ts`

```ts
export interface GestureBinding {
    dispose(): void;
}
```

### `PressOptions`

- Kind: interface
- Declaration module: `interaction/gestures.d.ts`

```ts
export interface PressOptions {
    readonly disabled?: boolean;
    readonly onPress: (event: PointerEvent | KeyboardEvent) => void;
    readonly onPressStart?: (event: Event) => void;
    readonly onPressEnd?: (event: Event) => void;
}
```

### `SwipeOptions`

- Kind: interface
- Declaration module: `interaction/gestures.d.ts`

```ts
export interface SwipeOptions {
    readonly threshold?: number;
    readonly onSwipe: (direction: 'left' | 'right' | 'up' | 'down', event: PointerEvent) => void;
}
```

### `installFocusVisible`

- Kind: re-export
- Declaration module: `interaction/index.d.ts`

```ts
export { installFocusVisible } from './focus-visible.js';
```

### `focusFirst`

- Kind: function
- Declaration module: `interaction/navigation.d.ts`

```ts
export declare function focusFirst(container: ParentNode): boolean;
```

### `focusLast`

- Kind: function
- Declaration module: `interaction/navigation.d.ts`

```ts
export declare function focusLast(container: ParentNode): boolean;
```

### `FocusOptions`

- Kind: interface
- Declaration module: `interaction/navigation.d.ts`

```ts
export interface FocusOptions {
    readonly selector?: string;
    readonly loop?: boolean;
    readonly orientation?: 'horizontal' | 'vertical' | 'both';
}
```

### `getFocusable`

- Kind: function
- Declaration module: `interaction/navigation.d.ts`

```ts
export declare function getFocusable(container: ParentNode, selector?: string): HTMLElement[];
```

### `RovingFocusManager`

- Kind: class
- Declaration module: `interaction/navigation.d.ts`

```ts
export declare class RovingFocusManager {
    #private;
    private readonly container;
    private readonly options;
    constructor(container: HTMLElement, options?: FocusOptions);
    refresh(): readonly HTMLElement[];
    focus(index: number): boolean;
    move(delta: number): boolean;
    handleKey(event: KeyboardEvent): boolean;
}
```

## motion-driver

### `bindAnimate`

- Kind: function
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare function bindAnimate(animate: ExternalAnimate, name?: string): MotionDriver;
```

### `bindMotion`

- Kind: function
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare function bindMotion(driver: MotionDriver): MotionDriver;
```

### `createMotionDriver`

- Kind: function
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare function createMotionDriver(name: string, animate: ExternalAnimate, animateKeyframes?: ExternalAnimateKeyframes): MotionDriver;
```

### `ExternalAnimate`

- Kind: type
- Declaration module: `motion-driver/index.d.ts`

```ts
export type ExternalAnimate = (target: MotionTarget, state: MotionState, options: Readonly<Record<string, unknown>>) => ExternalAnimateResult | Promise<ExternalAnimateResult>;
```

### `ExternalAnimateKeyframes`

- Kind: type
- Declaration module: `motion-driver/index.d.ts`

```ts
export type ExternalAnimateKeyframes = (target: MotionTarget, frames: readonly MotionKeyframe[], options: Readonly<Record<string, unknown>>) => ExternalAnimateResult | Promise<ExternalAnimateResult>;
```

### `ExternalAnimateResult`

- Kind: interface
- Declaration module: `motion-driver/index.d.ts`

```ts
export interface ExternalAnimateResult {
    readonly finished?: Promise<unknown>;
    stop?(): void;
    cancel?(): void;
    pause?(): void;
    play?(): void;
    finish?(): void;
}
```

### `MotionComponentAdapter`

- Kind: const
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare const MotionComponentAdapter: (component: unknown) => Readonly<{
    kind: string;
    component: unknown;
}>;
```

### `MotionDriverAdapter`

- Kind: function
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare function MotionDriverAdapter(animate: ExternalAnimate, name?: string): MotionDriver;
```

### `MotionTimelineAdapter`

- Kind: const
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare const MotionTimelineAdapter: (timeline: unknown) => Readonly<{
    kind: string;
    timeline: unknown;
}>;
```

### `MotionValueAdapter`

- Kind: const
- Declaration module: `motion-driver/index.d.ts`

```ts
export declare const MotionValueAdapter: (value: unknown) => Readonly<{
    kind: string;
    value: unknown;
}>;
```

## motion

### `animate`

- Kind: function
- Declaration module: `motion/adapter.d.ts`

```ts
export declare function animate(target: MotionTarget, state: MotionState, config?: MotionConfig): MotionHandle;
```

### `animation`

- Kind: const
- Declaration module: `motion/adapter.d.ts`

```ts
export declare const animation: typeof animate;
```

### `createAnimation`

- Kind: const
- Declaration module: `motion/adapter.d.ts`

```ts
export declare const createAnimation: typeof animate;
```

### `MotionAdapter`

- Kind: function
- Declaration module: `motion/adapter.d.ts`

```ts
export declare function MotionAdapter<TFunction extends Function>(fn: TFunction): MotionHookBinding<TFunction>;
```

### `MotionController`

- Kind: interface
- Declaration module: `motion/adapter.d.ts`

```ts
export interface MotionController {
    readonly config: ResolvedMotionConfig;
    readonly driver: MotionDriver;
    readonly disposed: boolean;
    V<const T extends Record<string, MotionState>>(states: T): Variation<T> & Readonly<T>;
    animate(target: MotionTarget, state: MotionState, overrides?: MotionConfig): MotionHandle;
    animateKeyframes(target: MotionTarget, frames: readonly MotionKeyframe[], overrides?: MotionConfig): MotionHandle;
    sequence(): MotionSequence;
    timeline(): MotionTimeline;
    spring(config?: SpringConfig): SpringController;
    velocity(options?: VelocityTrackerOptions): VelocityTracker;
    bind<TFunction extends Function>(fn: TFunction, options?: BindingOptions): BindingDescriptor<TFunction>;
    adapt<TFunction extends Function>(fn: TFunction, options?: BindingOptions): BindingDescriptor<TFunction>;
    with(overrides?: MotionConfig): MotionController;
    configure(overrides: MotionConfig): MotionController;
    connect(driver: MotionDriver): MotionController;
    register(name: string, driver: MotionDriver): MotionController;
    useDriver(name: string): MotionController;
    cancel(): void;
    dispose(): void;
}
```

### `MotionDriverBinding`

- Kind: interface
- Declaration module: `motion/adapter.d.ts`

```ts
export interface MotionDriverBinding {
    readonly name: string;
    animate(target: MotionTarget, state: MotionState, config: ResolvedMotionConfig): MotionHandle;
    animateKeyframes?(target: MotionTarget, frames: readonly MotionKeyframe[], config: ResolvedMotionConfig): MotionHandle;
}
```

### `MotionHookBinding`

- Kind: interface
- Declaration module: `motion/adapter.d.ts`

```ts
export interface MotionHookBinding<TFunction extends Function = Function> extends BindingDescriptor<TFunction> {
    readonly kind: 'hook' | 'function' | string;
}
```

### `cubicBezier`

- Kind: function
- Declaration module: `motion/easing.d.ts`

```ts
export declare function cubicBezier(x1: number, y1: number, x2: number, y2: number): EasingFunction;
```

### `ease`

- Kind: const
- Declaration module: `motion/easing.d.ts`

```ts
export declare const ease: Readonly<{
    linear: EasingFunction;
    easeIn: EasingFunction;
    easeOut: EasingFunction;
    easeInOut: EasingFunction;
    cubicIn: EasingFunction;
    cubicOut: EasingFunction;
    cubicInOut: EasingFunction;
    backOut: EasingFunction;
    elasticOut: EasingFunction;
    bounceOut: EasingFunction;
}>;
```

### `EasingFunction`

- Kind: type
- Declaration module: `motion/easing.d.ts`

```ts
export type EasingFunction = (progress: number) => number;
```

### `resolveEasing`

- Kind: function
- Declaration module: `motion/easing.d.ts`

```ts
export declare function resolveEasing(value: string | EasingFunction): EasingFunction;
```

### `animate`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { animate, animation, createAnimation } from './adapter.js';
```

### `animation`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { animate, animation, createAnimation } from './adapter.js';
```

### `callbackStep`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `conditionalStep`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `createAnimation`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { animate, animation, createAnimation } from './adapter.js';
```

### `cubicBezier`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { ease, cubicBezier, resolveEasing } from './easing.js';
```

### `delay`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { transition, transitions, stagger, pacing, pace, delay } from './transitions.js';
```

### `ease`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { ease, cubicBezier, resolveEasing } from './easing.js';
```

### `frame`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { keyframes, frame, frames } from './keyframes.js';
```

### `frames`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { keyframes, frame, frames } from './keyframes.js';
```

### `keyframes`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { keyframes, frame, frames } from './keyframes.js';
```

### `MotionAdapter`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionAdapter } from './adapter.js';
```

### `MotionSequence`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `MotionTimeline`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionTimeline } from './timeline.js';
```

### `NativeDriver`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { NativeDriver } from './native-driver.js';
```

### `pace`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { transition, transitions, stagger, pacing, pace, delay } from './transitions.js';
```

### `pacing`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { transition, transitions, stagger, pacing, pace, delay } from './transitions.js';
```

### `parallel`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `resolveEasing`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { ease, cubicBezier, resolveEasing } from './easing.js';
```

### `sequence`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `serial`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `stagger`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { transition, transitions, stagger, pacing, pace, delay } from './transitions.js';
```

### `transition`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { transition, transitions, stagger, pacing, pace, delay } from './transitions.js';
```

### `transitions`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { transition, transitions, stagger, pacing, pace, delay } from './transitions.js';
```

### `V`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { V } from './variation.js';
```

### `wait`

- Kind: re-export
- Declaration module: `motion/index.d.ts`

```ts
export { MotionSequence, sequence, wait, parallel, serial, callbackStep, conditionalStep } from './sequence.js';
```

### `frame`

- Kind: function
- Declaration module: `motion/keyframes.d.ts`

```ts
export declare function frame(state: MotionState, offset?: number): MotionKeyframe;
```

### `frames`

- Kind: const
- Declaration module: `motion/keyframes.d.ts`

```ts
export declare const frames: typeof keyframes;
```

### `keyframes`

- Kind: function
- Declaration module: `motion/keyframes.d.ts`

```ts
export declare function keyframes(...frames: readonly (MotionState | MotionKeyframe)[]): readonly MotionKeyframe[];
```

### `MotionKeyframe`

- Kind: interface
- Declaration module: `motion/keyframes.d.ts`

```ts
export interface MotionKeyframe {
    readonly offset?: number;
    readonly state: MotionState;
    readonly easing?: string;
}
```

### `NativeDriver`

- Kind: class
- Declaration module: `motion/native-driver.d.ts`

```ts
export declare class NativeDriver implements MotionDriver {
    #private;
    readonly name = "native";
    animate(target: MotionTarget, state: MotionState, config: ResolvedMotionConfig): MotionHandle;
    animateKeyframes(target: MotionTarget, frames: readonly MotionKeyframe[], config: ResolvedMotionConfig): MotionHandle;
}
```

### `callbackStep`

- Kind: function
- Declaration module: `motion/sequence.d.ts`

```ts
export declare function callbackStep(callback: () => void): SequenceTask;
```

### `conditionalStep`

- Kind: function
- Declaration module: `motion/sequence.d.ts`

```ts
export declare function conditionalStep(predicate: () => boolean, task: SequenceTask): SequenceTask;
```

### `delay`

- Kind: const
- Declaration module: `motion/sequence.d.ts`

```ts
export declare const delay: typeof wait;
```

### `MotionSequence`

- Kind: class
- Declaration module: `motion/sequence.d.ts`

```ts
export declare class MotionSequence {
    #private;
    private readonly runner?;
    constructor(runner?: SequenceAnimationRunner | undefined);
    get isPlaying(): boolean;
    get isPaused(): boolean;
    get status(): string;
    get length(): number;
    task(run: SequenceTask): this;
    animate(run: SequenceTask): this;
    animate(target: MotionTarget, state: MotionState): this;
    variation<T extends VariationMap>(target: MotionTarget, states: Variation<T>, name: keyof T): this;
    wait(duration: number): this;
    parallel(...tasks: SequenceTask[]): this;
    when(condition: () => boolean, run: SequenceTask): this;
    repeat(count: number): this;
    loop(count?: number): this;
    speed(multiplier: number): this;
    seek(progress: number): this;
    reverse(): this;
    pause(): void;
    resume(): void;
    cancel(reason?: unknown): void;
    restart(): Promise<void>;
    play(): Promise<void>;
}
```

### `parallel`

- Kind: function
- Declaration module: `motion/sequence.d.ts`

```ts
export declare function parallel(...tasks: SequenceTask[]): SequenceTask;
```

### `sequence`

- Kind: function
- Declaration module: `motion/sequence.d.ts`

```ts
export declare function sequence(runner?: SequenceAnimationRunner): MotionSequence;
```

### `SequenceAnimationRunner`

- Kind: type
- Declaration module: `motion/sequence.d.ts`

```ts
export type SequenceAnimationRunner = (target: MotionTarget, state: MotionState, signal: AbortSignal) => void | Promise<void>;
```

### `SequenceTask`

- Kind: type
- Declaration module: `motion/sequence.d.ts`

```ts
export type SequenceTask = (signal: AbortSignal) => void | Promise<void>;
```

### `serial`

- Kind: function
- Declaration module: `motion/sequence.d.ts`

```ts
export declare function serial(...tasks: SequenceTask[]): SequenceTask;
```

### `wait`

- Kind: function
- Declaration module: `motion/sequence.d.ts`

```ts
export declare function wait(duration: number): SequenceTask;
```

### `MotionTimeline`

- Kind: class
- Declaration module: `motion/timeline.d.ts`

```ts
export declare class MotionTimeline {
    #private;
    private readonly runner;
    constructor(runner: TimelineRunner);
    get duration(): number;
    get isPlaying(): boolean;
    get isPaused(): boolean;
    add(target: MotionTarget, state: MotionState, options?: MotionConfig & {
        readonly at?: number;
    }): this;
    animate(target: MotionTarget, state: MotionState, options?: MotionConfig & {
        readonly at?: number;
    }): this;
    addKeyframes(target: MotionTarget, inputFrames: readonly MotionKeyframe[], options?: MotionConfig & {
        readonly at?: number;
    }): this;
    animateKeyframes(target: MotionTarget, inputFrames: readonly MotionKeyframe[], options?: MotionConfig & {
        readonly at?: number;
    }): this;
    wait(duration: number): this;
    stagger(items: readonly {
        readonly target: MotionTarget;
        readonly state: MotionState;
        readonly config?: MotionConfig;
    }[], interval: number): this;
    speed(multiplier: number): this;
    sort(): this;
    pause(): void;
    resume(): void;
    cancel(reason?: unknown): void;
    restart(): Promise<void>;
    finish(): void;
    reverse(): void;
    clear(): void;
    play(): Promise<void>;
    dispose(): void;
}
```

### `TimelineRunner`

- Kind: interface
- Declaration module: `motion/timeline.d.ts`

```ts
export interface TimelineRunner {
    animate(target: MotionTarget, state: MotionState, config?: MotionConfig): MotionHandle;
    animateKeyframes?(target: MotionTarget, frames: readonly MotionKeyframe[], config?: MotionConfig): MotionHandle;
}
```

### `delay`

- Kind: function
- Declaration module: `motion/transitions.d.ts`

```ts
export declare function delay(duration: number): MotionConfig;
```

### `pace`

- Kind: const
- Declaration module: `motion/transitions.d.ts`

```ts
export declare const pace: Readonly<{
    stagger: typeof stagger;
    delay: typeof delay;
}>;
```

### `pacing`

- Kind: const
- Declaration module: `motion/transitions.d.ts`

```ts
export declare const pacing: Readonly<{
    stagger: typeof stagger;
    delay: typeof delay;
}>;
```

### `stagger`

- Kind: function
- Declaration module: `motion/transitions.d.ts`

```ts
export declare function stagger(count: number, interval: number, initialDelay?: number): number[];
```

### `transition`

- Kind: function
- Declaration module: `motion/transitions.d.ts`

```ts
export declare function transition(config?: MotionConfig): Readonly<MotionConfig>;
```

### `transitions`

- Kind: const
- Declaration module: `motion/transitions.d.ts`

```ts
export declare const transitions: Readonly<{
    instant: Readonly<{
        duration: 0;
        easing: "linear";
    }>;
    fast: Readonly<{
        duration: 140;
        easing: "ease-out";
    }>;
    standard: Readonly<{
        duration: 240;
        easing: "ease-in-out";
    }>;
    expressive: Readonly<{
        duration: 420;
        easing: "cubic-out";
    }>;
    gentle: Readonly<{
        duration: 600;
        easing: "ease-in-out";
    }>;
}>;
```

### `MotionConfig`

- Kind: interface
- Declaration module: `motion/types.d.ts`

```ts
export interface MotionConfig {
    readonly driver?: string;
    readonly engine?: string;
    readonly duration?: number;
    readonly delay?: number;
    readonly easing?: MotionEasing;
    readonly reducedMotion?: ReducedMotionPolicy;
    readonly respectReducedMotion?: boolean;
    readonly adaptive?: boolean;
}
```

### `MotionDriver`

- Kind: interface
- Declaration module: `motion/types.d.ts`

```ts
export interface MotionDriver {
    readonly name: string;
    animate(target: MotionTarget, state: MotionState, config: ResolvedMotionConfig): MotionHandle;
    animateKeyframes?(target: MotionTarget, frames: readonly MotionKeyframe[], config: ResolvedMotionConfig): MotionHandle;
    dispose?(): void;
}
```

### `MotionEasing`

- Kind: type
- Declaration module: `motion/types.d.ts`

```ts
export type MotionEasing = 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | (string & {});
```

### `MotionHandle`

- Kind: interface
- Declaration module: `motion/types.d.ts`

```ts
export interface MotionHandle {
    readonly finished: Promise<void>;
    play(): void;
    pause(): void;
    cancel(): void;
    finish(): void;
    reverse?(): void;
    seek?(progress: number): void;
    readonly currentTime?: number | null;
}
```

### `MotionState`

- Kind: type
- Declaration module: `motion/types.d.ts`

```ts
export type MotionState = Readonly<Record<string, MotionValue>>;
```

### `MotionTarget`

- Kind: type
- Declaration module: `motion/types.d.ts`

```ts
export type MotionTarget = object | string;
```

### `MotionValue`

- Kind: type
- Declaration module: `motion/types.d.ts`

```ts
export type MotionValue = number | string;
```

### `ReducedMotionPolicy`

- Kind: type
- Declaration module: `motion/types.d.ts`

```ts
export type ReducedMotionPolicy = 'respect' | 'always' | 'never';
```

### `ResolvedMotionConfig`

- Kind: interface
- Declaration module: `motion/types.d.ts`

```ts
export interface ResolvedMotionConfig {
    readonly driver: string;
    readonly duration: number;
    readonly delay: number;
    readonly easing: MotionEasing;
    readonly reducedMotion: ReducedMotionPolicy;
    readonly adaptive: boolean;
}
```

### `V`

- Kind: function
- Declaration module: `motion/variation.d.ts`

```ts
export declare function V<const T extends Record<string, MotionState>>(states: T): Variation<T> & Readonly<T>;
```

### `Variation`

- Kind: interface
- Declaration module: `motion/variation.d.ts`

```ts
export interface Variation<T extends VariationMap> {
    readonly states: Readonly<T>;
    get<K extends keyof T>(name: K): T[K];
    has(name: string): boolean;
    names(): Array<keyof T>;
}
```

### `VariationMap`

- Kind: type
- Declaration module: `motion/variation.d.ts`

```ts
export type VariationMap = Readonly<Record<string, MotionState>>;
```

## nd

### `rotate`

- Kind: re-export
- Declaration module: `nd/index.d.ts`

```ts
export { rotate, translate, scale } from './transforms.js';
```

### `scale`

- Kind: re-export
- Declaration module: `nd/index.d.ts`

```ts
export { rotate, translate, scale } from './transforms.js';
```

### `translate`

- Kind: re-export
- Declaration module: `nd/index.d.ts`

```ts
export { rotate, translate, scale } from './transforms.js';
```

### `differentiate`

- Kind: function
- Declaration module: `nd/integrate.d.ts`

```ts
export declare function differentiate(previous: NDVector, current: NDVector, dt: number): NDVector;
```

### `integrate`

- Kind: function
- Declaration module: `nd/integrate.d.ts`

```ts
export declare function integrate(position: NDVector, velocity: NDVector, acceleration: NDVector, dt: number): {
    readonly position: NDVector;
    readonly velocity: NDVector;
};
```

### `integrateArray`

- Kind: const
- Declaration module: `nd/integrate.d.ts`

```ts
export declare const integrateArray: (values: readonly number[]) => NDVector;
```

### `integratePosition`

- Kind: function
- Declaration module: `nd/integrate.d.ts`

```ts
export declare function integratePosition(position: NDVector, velocity: NDVector, dt: number): NDVector;
```

### `integrateSamples`

- Kind: function
- Declaration module: `nd/integrate.d.ts`

```ts
export declare function integrateSamples(samples: readonly number[], dt: number, initial?: number): number[];
```

### `integrateScalar`

- Kind: function
- Declaration module: `nd/integrate.d.ts`

```ts
export declare function integrateScalar(value: number, rate: number, dt: number): number;
```

### `integrateVelocity`

- Kind: function
- Declaration module: `nd/integrate.d.ts`

```ts
export declare function integrateVelocity(velocity: NDVector, acceleration: NDVector, dt: number): NDVector;
```

### `applyMatrix`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function applyMatrix(value: Matrix, vector: readonly number[]): number[];
```

### `identity`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function identity(size: number): number[][];
```

### `matrix`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function matrix(rows: number, columns: number, fill?: number): number[][];
```

### `Matrix`

- Kind: type
- Declaration module: `nd/matrix.d.ts`

```ts
export type Matrix = readonly (readonly number[])[];
```

### `multiplyMatrices`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function multiplyMatrices(a: Matrix, b: Matrix): number[][];
```

### `rotation2D`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function rotation2D(radians: number): number[][];
```

### `scale2D`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function scale2D(x: number, y?: number): number[][];
```

### `transform`

- Kind: const
- Declaration module: `nd/matrix.d.ts`

```ts
export declare const transform: Readonly<{
    matrix: typeof matrix;
    identity: typeof identity;
    transpose: typeof transpose;
    multiply: typeof multiplyMatrices;
    apply: typeof applyMatrix;
    rotate: typeof rotation2D;
    translate: typeof translation2D;
    scale: typeof scale2D;
}>;
```

### `translation2D`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function translation2D(x: number, y: number): number[][];
```

### `transpose`

- Kind: function
- Declaration module: `nd/matrix.d.ts`

```ts
export declare function transpose(value: Matrix): number[][];
```

### `rotate`

- Kind: function
- Declaration module: `nd/transforms.d.ts`

```ts
export declare function rotate(vector: NDVector, radians: number): NDVector;
```

### `scale`

- Kind: function
- Declaration module: `nd/transforms.d.ts`

```ts
export declare function scale(vector: NDVector, factor: number | NDVector): NDVector;
```

### `translate`

- Kind: function
- Declaration module: `nd/transforms.d.ts`

```ts
export declare function translate(vector: NDVector, offset: NDVector): NDVector;
```

### `add`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function add(a: NDVector, b: NDVector): NDVector;
```

### `cross`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function cross(a: NDVector, b: NDVector): NDVector;
```

### `distance`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function distance(a: NDVector, b: NDVector): number;
```

### `divide`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function divide(a: NDVector, b: NDVector | number): NDVector;
```

### `dot`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function dot(a: NDVector, b: NDVector): number;
```

### `interpolateVector`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function interpolateVector(stops: readonly NDVector[], progress: number): NDVector;
```

### `lerpVector`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function lerpVector(a: NDVector, b: NDVector, progress: number): NDVector;
```

### `magnitude`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function magnitude(vector: NDVector): number;
```

### `MAX_VECTOR_DIMENSIONS`

- Kind: const
- Declaration module: `nd/vector.d.ts`

```ts
export declare const MAX_VECTOR_DIMENSIONS = 1000000;
```

### `multiply`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function multiply(a: NDVector, b: NDVector | number): NDVector;
```

### `NDVector`

- Kind: interface
- Declaration module: `nd/vector.d.ts`

```ts
export interface NDVector {
    readonly dimensions: number;
    readonly values: Float64Array;
    add(other: NDVector): NDVector;
    subtract(other: NDVector): NDVector;
    multiply(other: NDVector | number): NDVector;
    divide(other: NDVector | number): NDVector;
    scale(scalar: number): NDVector;
    dot(other: NDVector): number;
    magnitude(): number;
    normalise(): NDVector;
    normalize(): NDVector;
    distance(other: NDVector): number;
    clone(): NDVector;
    toArray(): number[];
    map(mapper: (value: number, index: number) => number): NDVector;
    get(index: number): number;
}
```

### `normalizeVector`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function normalizeVector(vector: NDVector): NDVector;
```

### `project`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function project(vector: NDVector, onto: NDVector): NDVector;
```

### `reflect`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function reflect(vector: NDVector, normal: NDVector): NDVector;
```

### `scaleVector`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function scaleVector(vector: NDVector, scalar: number): NDVector;
```

### `SparseNDVector`

- Kind: interface
- Declaration module: `nd/vector.d.ts`

```ts
export interface SparseNDVector extends NDVector {
    readonly nonZeroCount: number;
    readonly entries: ReadonlyMap<number, number>;
    set(index: number, value: number): SparseNDVector;
}
```

### `sparseVector`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function sparseVector(options: SparseVectorOptions): SparseNDVector;
```

### `SparseVectorOptions`

- Kind: interface
- Declaration module: `nd/vector.d.ts`

```ts
export interface SparseVectorOptions {
    readonly dimensions: number;
    readonly entries?: ReadonlyMap<number, number> | Readonly<Record<number, number>> | readonly (readonly [number, number])[];
}
```

### `subtract`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function subtract(a: NDVector, b: NDVector): NDVector;
```

### `vec`

- Kind: const
- Declaration module: `nd/vector.d.ts`

```ts
export declare const vec: Readonly<{
    nd: typeof vecND;
    from: typeof vectorFrom;
    sparse: typeof sparseVector;
}>;
```

### `vec1`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function vec1(x?: number): NDVector;
```

### `vec2`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function vec2(x?: number, y?: number): NDVector;
```

### `vec3`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function vec3(x?: number, y?: number, z?: number): NDVector;
```

### `vec4`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function vec4(x?: number, y?: number, z?: number, w?: number): NDVector;
```

### `vecND`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function vecND(dimensions: number, fill?: number): NDVector;
```

### `vectorFrom`

- Kind: function
- Declaration module: `nd/vector.d.ts`

```ts
export declare function vectorFrom(values: ArrayLike<number>): NDVector;
```

## performance

### `createProfiler`

- Kind: function
- Declaration module: `performance/measurement.d.ts`

```ts
export declare function createProfiler(): {
    record(name: string, durationMs: number): void;
    report(): Readonly<{
        [k: string]: Readonly<{
            count: number;
            average: number;
            min: number;
            max: number;
        }>;
    }>;
    clear(): void;
};
```

### `measure`

- Kind: function
- Declaration module: `performance/measurement.d.ts`

```ts
export declare function measure<T>(name: string, operation: () => T): {
    readonly value: T;
    readonly measurement: Measurement;
};
```

### `measureAsync`

- Kind: function
- Declaration module: `performance/measurement.d.ts`

```ts
export declare function measureAsync<T>(name: string, operation: () => Promise<T>): Promise<{
    readonly value: T;
    readonly measurement: Measurement;
}>;
```

### `Measurement`

- Kind: interface
- Declaration module: `performance/measurement.d.ts`

```ts
export interface Measurement {
    readonly name: string;
    readonly durationMs: number;
    readonly startedAt: number;
    readonly endedAt: number;
}
```

### `lruCache`

- Kind: function
- Declaration module: `performance/memoization.d.ts`

```ts
export declare function lruCache<K, V>(limit?: number): MemoCache<K, V>;
```

### `MemoCache`

- Kind: interface
- Declaration module: `performance/memoization.d.ts`

```ts
export interface MemoCache<K, V> {
    get(key: K): V | undefined;
    set(key: K, value: V): void;
    has(key: K): boolean;
    delete(key: K): boolean;
    clear(): void;
    readonly size: number;
}
```

### `memoize`

- Kind: function
- Declaration module: `performance/memoization.d.ts`

```ts
export declare function memoize<A extends readonly unknown[], R>(fn: (...args: A) => R, keyOf?: (...args: A) => unknown, limit?: number): (...args: A) => R;
```

### `createFrameScheduler`

- Kind: function
- Declaration module: `performance/scheduler.d.ts`

```ts
export declare function createFrameScheduler(): FrameScheduler;
```

### `FrameCallback`

- Kind: type
- Declaration module: `performance/scheduler.d.ts`

```ts
export type FrameCallback = (time: number) => void;
```

### `FrameScheduler`

- Kind: interface
- Declaration module: `performance/scheduler.d.ts`

```ts
export interface FrameScheduler {
    schedule(callback: FrameCallback): number;
    cancel(id: number): void;
    flush(time?: number): void;
    dispose(): void;
    readonly pending: number;
}
```

## physics

### `BodyOptions`

- Kind: interface
- Declaration module: `physics/body.d.ts`

```ts
export interface BodyOptions {
    readonly position?: NDVector;
    readonly velocity?: NDVector;
    readonly acceleration?: NDVector;
    readonly mass?: number;
    readonly damping?: number;
}
```

### `createBody`

- Kind: function
- Declaration module: `physics/body.d.ts`

```ts
export declare function createBody(options?: BodyOptions): PhysicsBody;
```

### `createSimulation`

- Kind: function
- Declaration module: `physics/body.d.ts`

```ts
export declare function createSimulation(): Simulation;
```

### `PhysicsBody`

- Kind: interface
- Declaration module: `physics/body.d.ts`

```ts
export interface PhysicsBody {
    readonly position: NDVector;
    readonly velocity: NDVector;
    readonly acceleration: NDVector;
    readonly mass: number;
    readonly sleeping: boolean;
    applyForce(force: NDVector): void;
    setTarget(target: NDVector): void;
    step(dt: number): void;
    reset(): void;
}
```

### `Simulation`

- Kind: interface
- Declaration module: `physics/body.d.ts`

```ts
export interface Simulation {
    readonly bodies: readonly PhysicsBody[];
    add(body: PhysicsBody): void;
    remove(body: PhysicsBody): boolean;
    step(dt: number): void;
    reset(): void;
}
```

### `damping`

- Kind: function
- Declaration module: `physics/drag.d.ts`

```ts
export declare function damping(value: number, coefficient: number, dt: number): number;
```

### `friction`

- Kind: function
- Declaration module: `physics/drag.d.ts`

```ts
export declare function friction(velocity: NDVector, coefficient: number, dt: number): NDVector;
```

### `inertia`

- Kind: function
- Declaration module: `physics/drag.d.ts`

```ts
export declare function inertia(velocity: NDVector, frictionCoefficient: number, dt: number): NDVector;
```

### `kineticEnergy`

- Kind: function
- Declaration module: `physics/drag.d.ts`

```ts
export declare function kineticEnergy(mass: number, velocity: NDVector): number;
```

### `force`

- Kind: function
- Declaration module: `physics/forces.d.ts`

```ts
export declare function force(options: ForceOptions): NDVector;
```

### `ForceOptions`

- Kind: interface
- Declaration module: `physics/forces.d.ts`

```ts
export interface ForceOptions {
    readonly mass: number;
    readonly acceleration: NDVector;
}
```

### `gravity`

- Kind: function
- Declaration module: `physics/forces.d.ts`

```ts
export declare function gravity(dimensions?: number, magnitude?: number, axis?: number): NDVector;
```

### `impulse`

- Kind: function
- Declaration module: `physics/forces.d.ts`

```ts
export declare function impulse(forceValue: NDVector, seconds: number): NDVector;
```

### `mass`

- Kind: function
- Declaration module: `physics/forces.d.ts`

```ts
export declare function mass(forceValue: NDVector, accelerationValue: NDVector, epsilon?: number): number;
```

### `momentum`

- Kind: function
- Declaration module: `physics/forces.d.ts`

```ts
export declare function momentum(massValue: number, velocityValue: NDVector): NDVector;
```

### `acceleration`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `calculateVelocity`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `displacement`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `estimateVelocity`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `integratePosition`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { integrateVelocity, integratePosition } from '../nd/integrate.js';
```

### `integrateVelocity`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { integrateVelocity, integratePosition } from '../nd/integrate.js';
```

### `position`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `scalarAcceleration`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `scalarVelocity`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `vectorFromKinematics`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { acceleration, position, displacement, estimateVelocity, scalarVelocity, scalarAcceleration, vectorFromKinematics, velocity as calculateVelocity } from './kinematics.js';
```

### `velocity`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { velocityTracker, velocity } from './velocity-tracker.js';
```

### `velocityTracker`

- Kind: re-export
- Declaration module: `physics/index.d.ts`

```ts
export { velocityTracker, velocity } from './velocity-tracker.js';
```

### `acceleration`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function acceleration(changeInVelocity: NDVector, elapsedSeconds: number): NDVector;
```

### `displacement`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function displacement(from: NDVector, to: NDVector): NDVector;
```

### `estimateVelocity`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function estimateVelocity(previous: NDVector, current: NDVector, dt: number): NDVector;
```

### `position`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function position(initial: NDVector, velocityValue: NDVector, elapsedSeconds: number): NDVector;
```

### `scalarAcceleration`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function scalarAcceleration(change: number, elapsedSeconds: number): number;
```

### `scalarVelocity`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function scalarVelocity(distanceValue: number, elapsedSeconds: number): number;
```

### `vectorFromKinematics`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function vectorFromKinematics(values: readonly number[]): NDVector;
```

### `velocity`

- Kind: function
- Declaration module: `physics/kinematics.d.ts`

```ts
export declare function velocity(displacement: NDVector, elapsedSeconds: number): NDVector;
```

### `spring`

- Kind: function
- Declaration module: `physics/spring.d.ts`

```ts
export declare function spring(config?: SpringConfig): SpringController;
```

### `SpringConfig`

- Kind: interface
- Declaration module: `physics/spring.d.ts`

```ts
export interface SpringConfig {
    readonly stiffness?: number;
    readonly damping?: number;
    readonly mass?: number;
    readonly precision?: number;
}
```

### `SpringController`

- Kind: interface
- Declaration module: `physics/spring.d.ts`

```ts
export interface SpringController {
    readonly state: SpringState;
    setTarget(target: number): void;
    step(dt: number): SpringState;
    reset(position?: number): void;
}
```

### `SpringState`

- Kind: interface
- Declaration module: `physics/spring.d.ts`

```ts
export interface SpringState {
    readonly position: number;
    readonly velocity: number;
    readonly target: number;
    readonly done: boolean;
}
```

### `velocity`

- Kind: const
- Declaration module: `physics/velocity-tracker.d.ts`

```ts
export declare const velocity: typeof velocityTracker;
```

### `VelocitySample`

- Kind: interface
- Declaration module: `physics/velocity-tracker.d.ts`

```ts
export interface VelocitySample {
    readonly value: number;
    readonly acceleration: number;
    readonly timestamp: number;
}
```

### `velocityTracker`

- Kind: function
- Declaration module: `physics/velocity-tracker.d.ts`

```ts
export declare function velocityTracker(options?: VelocityTrackerOptions): VelocityTracker;
```

### `VelocityTracker`

- Kind: interface
- Declaration module: `physics/velocity-tracker.d.ts`

```ts
export interface VelocityTracker {
    readonly value: number;
    readonly acceleration: number;
    readonly samples: readonly VelocitySample[];
    update(position: number, deltaMs: number): number;
    reset(position?: number): void;
}
```

### `VelocityTrackerOptions`

- Kind: interface
- Declaration module: `physics/velocity-tracker.d.ts`

```ts
export interface VelocityTrackerOptions {
    readonly smoothing?: number;
    readonly maxSamples?: number;
}
```

## react-aria

### `AriaAdapter`

- Kind: function
- Declaration module: `react-aria/index.d.ts`

```ts
export declare function AriaAdapter(input: AriaAdapterInput): AriaBridge;
```

### `AriaAdapterInput`

- Kind: interface
- Declaration module: `react-aria/index.d.ts`

```ts
export interface AriaAdapterInput {
    readonly components?: object;
    readonly hooks?: object;
    readonly packages?: Readonly<Record<string, object>>;
}
```

### `AriaBridge`

- Kind: interface
- Declaration module: `react-aria/index.d.ts`

```ts
export interface AriaBridge {
    readonly id: 'react-aria';
    readonly capabilities: readonly string[];
    readonly components?: NamespaceBridge;
    readonly hooks?: NamespaceBridge;
    readonly packages: Readonly<Record<string, NamespaceBridge>>;
    supports(capabilityOrExport: string): boolean;
    get<T = unknown>(name: string): T | undefined;
    require<T = unknown>(name: string): T;
    bind(name: string, options?: BindingOptions): BindingDescriptor<Function>;
}
```

### `ariaCapabilities`

- Kind: function
- Declaration module: `react-aria/index.d.ts`

```ts
export declare function ariaCapabilities(input?: AriaAdapterInput): readonly string[];
```

### `ReactAriaAdapter`

- Kind: re-export
- Declaration module: `react-aria/index.d.ts`

```ts
export { AriaAdapter as ReactAriaAdapter };
```

## react-dom

### `DOMAdapter`

- Kind: function
- Declaration module: `react-dom/index.d.ts`

```ts
export declare function DOMAdapter(input?: DOMAdapterInput): DOMBridge;
```

### `DOMAdapterInput`

- Kind: interface
- Declaration module: `react-dom/index.d.ts`

```ts
export interface DOMAdapterInput {
    readonly dom?: object;
    readonly client?: object;
    readonly server?: object;
    readonly static?: object;
}
```

### `DOMBridge`

- Kind: interface
- Declaration module: `react-dom/index.d.ts`

```ts
export interface DOMBridge {
    readonly id: 'react-dom';
    readonly capabilities: readonly string[];
    readonly namespaces: Readonly<{
        dom?: NamespaceBridge;
        client?: NamespaceBridge;
        server?: NamespaceBridge;
        static?: NamespaceBridge;
    }>;
    supports(capability: string): boolean;
    observe(element: Element, callback: (entry: ResizeObserverEntry) => void): DOMObservation;
    observeLifecycle(element: Element, callback: (connected: boolean) => void): DOMObservation;
    bindAnimationTarget(element: Element): Readonly<{
        current: Element;
        readonly isConnected: boolean;
        dispose(): void;
    }>;
    dispose(): void;
}
```

### `DOMObservation`

- Kind: interface
- Declaration module: `react-dom/index.d.ts`

```ts
export interface DOMObservation {
    readonly element: Element;
    disconnect(): void;
}
```

## react

### `createReactBridge`

- Kind: function
- Declaration module: `react/bridge.d.ts`

```ts
export declare function createReactBridge<T extends object>(react: T): ReactBridge<T>;
```

### `REACT_CAPABILITY_EXPORTS`

- Kind: const
- Declaration module: `react/bridge.d.ts`

```ts
export declare const REACT_CAPABILITY_EXPORTS: Readonly<{
    readonly hooks: readonly ["useState", "useReducer", "useOptimistic", "useActionState", "useContext", "use", "useRef", "useImperativeHandle", "useEffect", "useLayoutEffect", "useInsertionEffect", "useEffectEvent", "useMemo", "useCallback", "useTransition", "useDeferredValue", "useDebugValue", "useId", "useSyncExternalStore"];
    readonly context: readonly ["createContext", "useContext"];
    readonly transitions: readonly ["startTransition", "useTransition", "addTransitionType"];
    readonly scheduling: readonly ["startTransition", "useTransition", "useDeferredValue", "cache", "cacheSignal"];
    readonly components: readonly ["Component", "PureComponent", "memo", "lazy", "forwardRef", "createElement"];
    readonly refs: readonly ["createRef", "useRef", "useImperativeHandle"];
    readonly children: readonly ["Children", "cloneElement", "isValidElement"];
    readonly testing: readonly ["act"];
    readonly cache: readonly ["cache", "cacheSignal"];
}>;
```

### `ReactBridge`

- Kind: interface
- Declaration module: `react/bridge.d.ts`

```ts
export interface ReactBridge<T extends object = Record<string, unknown>> extends NamespaceBridge<T> {
    readonly version: string | undefined;
    subscribe<TValue>(source: ReadonlySignal<TValue>, notify: () => void): () => void;
}
```

### `createReactBridge`

- Kind: re-export
- Declaration module: `react/index.d.ts`

```ts
export { createReactBridge, REACT_CAPABILITY_EXPORTS } from './bridge.js';
```

### `REACT_CAPABILITY_EXPORTS`

- Kind: re-export
- Declaration module: `react/index.d.ts`

```ts
export { createReactBridge, REACT_CAPABILITY_EXPORTS } from './bridge.js';
```

### `ReactMotionControls`

- Kind: interface
- Declaration module: `react/index.d.ts`

```ts
export interface ReactMotionControls<T extends Element = HTMLElement> {
    readonly ref: RefObject<T>;
    animate(state: MotionState, overrides?: MotionConfig): MotionHandle | undefined;
    cancel(): void;
    readonly isAnimating: boolean;
    readonly controller: MotionController;
}
```

### `ReactSequenceControls`

- Kind: interface
- Declaration module: `react/index.d.ts`

```ts
export interface ReactSequenceControls {
    readonly sequence: MotionSequence;
    readonly isPlaying: boolean;
    play(): Promise<void>;
    pause(): void;
    resume(): void;
    cancel(): void;
    restart(): Promise<void>;
}
```

### `useAdapter`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useAdapter<T>(factory: () => T, dependencies?: readonly unknown[]): T;
```

### `useAdapterBinding`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useAdapterBinding<T extends Function, A extends readonly unknown[], R>(binding: BindingDescriptor<T>, ...args: A): R;
```

### `useConstraint`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useConstraint(source: ReadonlySignal<number>, range: {
    readonly min: number;
    readonly max: number;
}): number;
```

### `useDrag`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useDrag(): {
    readonly dragging: boolean;
    readonly dragProps: {
        onPointerDown: (event: {
            clientX: number;
            clientY: number;
        }) => void;
        onPointerMove: (event: {
            clientX: number;
            clientY: number;
        }) => void;
        onPointerUp: () => void;
    };
    readonly delta: {
        readonly x: number;
        readonly y: number;
    };
};
```

### `useFocus`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useFocus<T extends HTMLElement = HTMLElement>(): {
    readonly ref: RefObject<T>;
    readonly focused: boolean;
    readonly onFocus: () => void;
    readonly onBlur: () => void;
};
```

### `useHover`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useHover(): {
    readonly hovered: boolean;
    readonly hoverProps: {
        onPointerEnter: () => void;
        onPointerLeave: () => void;
    };
};
```

### `useMotionAdapter`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useMotionAdapter(config?: MotionConfig): MotionController;
```

### `usePress`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function usePress(): {
    readonly pressed: boolean;
    readonly pressProps: {
        onPointerDown: () => void;
        onPointerUp: () => void;
        onPointerCancel: () => void;
        onKeyDown: (event: {
            key: string;
            repeat?: boolean;
            preventDefault(): void;
        }) => void;
        onKeyUp: (event: {
            key: string;
            preventDefault(): void;
        }) => void;
    };
};
```

### `useReducedMotion`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useReducedMotion(): boolean;
```

### `useSpring`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useSpring(target: number, config?: SpringConfig): number;
```

### `useTable`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useTable<T extends Record<string, unknown>>(rows: readonly T[]): readonly Readonly<T>[];
```

### `useTimeline`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useTimeline(controller: MotionController): MotionTimeline;
```

### `useVelo`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVelo<T>(source: ReadonlySignal<T>): T;
```

### `useVelocex`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVelocex(): VelocexContextValue;
```

### `useVelocexMotion`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVelocexMotion<T extends Element = HTMLDivElement>(config?: MotionConfig): ReactMotionControls<T>;
```

### `useVelocexSequence`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVelocexSequence(controller?: MotionController): ReactSequenceControls;
```

### `useVelocexVariation`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVelocexVariation<T extends Record<string, MotionState>>(states: T): Variation<T> & Readonly<T>;
```

### `useVelocity`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVelocity(): {
    readonly value: number;
    readonly acceleration: number;
    update(position: number, deltaMs: number): number;
    reset(position?: number): void;
};
```

### `useVeloComputed`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVeloComputed<T>(getter: () => T, dependencies: readonly ReadonlySignal<unknown>[]): T;
```

### `useVeloState`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVeloState<T>(initial: T): Signal<T>;
```

### `useVeloStateSignal`

- Kind: const
- Declaration module: `react/index.d.ts`

```ts
export declare const useVeloStateSignal: typeof useVeloState;
```

### `useVeloStore`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function useVeloStore<T extends object>(initial: T): Store<T>;
```

### `VelocexContext`

- Kind: const
- Declaration module: `react/index.d.ts`

```ts
export declare const VelocexContext: import("react").Context<VelocexContextValue>;
```

### `VelocexContextValue`

- Kind: interface
- Declaration module: `react/index.d.ts`

```ts
export interface VelocexContextValue {
    readonly version: string;
    readonly motion?: MotionController;
}
```

### `VelocexProvider`

- Kind: function
- Declaration module: `react/index.d.ts`

```ts
export declare function VelocexProvider(props: {
    readonly children?: ReactNode;
    readonly motion?: MotionController;
    readonly version?: string;
}): unknown;
```

## sequences

### `callbackStep`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `chain`

- Kind: function
- Declaration module: `sequences/index.d.ts`

```ts
export declare function chain<T>(...steps: readonly (() => T | Promise<T>)[]): Promise<T[]>;
```

### `conditionalStep`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `delay`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `loop`

- Kind: const
- Declaration module: `sequences/index.d.ts`

```ts
export declare const loop: typeof repeatTask;
```

### `MotionSequence`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `parallel`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `repeat`

- Kind: const
- Declaration module: `sequences/index.d.ts`

```ts
export declare const repeat: typeof repeatTask;
```

### `repeatTask`

- Kind: function
- Declaration module: `sequences/index.d.ts`

```ts
export declare function repeatTask(task: () => void | Promise<void>, count: number): () => Promise<void>;
```

### `sequence`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `serial`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

### `wait`

- Kind: re-export
- Declaration module: `sequences/index.d.ts`

```ts
export { MotionSequence, sequence, wait, delay, parallel, serial, callbackStep, conditionalStep } from '../motion/sequence.js';
```

## strings

### `camelCase`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function camelCase(value: string): string;
```

### `escapeRegExp`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function escapeRegExp(value: string): string;
```

### `formatNumber`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function formatNumber(value: number, options?: FormatOptions): string;
```

### `FormatOptions`

- Kind: interface
- Declaration module: `strings/format.d.ts`

```ts
export interface FormatOptions {
    readonly decimals?: number;
    readonly thousands?: string;
    readonly decimal?: string;
}
```

### `kebabCase`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function kebabCase(value: string): string;
```

### `slugify`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function slugify(value: string): string;
```

### `titleCase`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function titleCase(value: string): string;
```

### `truncate`

- Kind: function
- Declaration module: `strings/format.d.ts`

```ts
export declare function truncate(value: string, limit: number, suffix?: string): string;
```

### `StringToken`

- Kind: interface
- Declaration module: `strings/tokenize.d.ts`

```ts
export interface StringToken {
    readonly type: TokenKind;
    readonly value: string;
    readonly start: number;
    readonly end: number;
}
```

### `tokenize`

- Kind: function
- Declaration module: `strings/tokenize.d.ts`

```ts
export declare function tokenize(value: string): StringToken[];
```

### `TokenKind`

- Kind: type
- Declaration module: `strings/tokenize.d.ts`

```ts
export type TokenKind = 'word' | 'number' | 'whitespace' | 'punctuation';
```

### `words`

- Kind: function
- Declaration module: `strings/tokenize.d.ts`

```ts
export declare function words(value: string): string[];
```

### `replaceAll`

- Kind: function
- Declaration module: `strings/transform.d.ts`

```ts
export declare function replaceAll(value: string, search: string, replacement: string): string;
```

### `stripControlCharacters`

- Kind: function
- Declaration module: `strings/transform.d.ts`

```ts
export declare function stripControlCharacters(value: string): string;
```

### `transform`

- Kind: const
- Declaration module: `strings/transform.d.ts`

```ts
export declare const transform: Readonly<{
    camelCase: typeof camelCase;
    kebabCase: typeof kebabCase;
    slugify: typeof slugify;
    titleCase: typeof titleCase;
}>;
```

## ui

### `fade`

- Kind: function
- Declaration module: `ui/effects.d.ts`

```ts
export declare function fade(from?: number, to?: number): readonly [MotionState, MotionState];
```

### `scale`

- Kind: function
- Declaration module: `ui/effects.d.ts`

```ts
export declare function scale(from?: number, to?: number): readonly [MotionState, MotionState];
```

### `slide`

- Kind: function
- Declaration module: `ui/effects.d.ts`

```ts
export declare function slide(axis?: 'x' | 'y', distance?: number): readonly [MotionState, MotionState];
```

### `staggerStates`

- Kind: function
- Declaration module: `ui/effects.d.ts`

```ts
export declare function staggerStates<T>(items: readonly T[], interval: number, createState: (item: T, index: number) => MotionState): readonly {
    readonly item: T;
    readonly index: number;
    readonly delay: number;
    readonly state: MotionState;
}[];
```

### `createDisclosure`

- Kind: function
- Declaration module: `ui/models.d.ts`

```ts
export declare function createDisclosure(initial?: boolean): DisclosureModel;
```

### `createSliderModel`

- Kind: function
- Declaration module: `ui/models.d.ts`

```ts
export declare function createSliderModel(options: {
    min: number;
    max: number;
    value?: number;
    step?: number;
}): SliderModel;
```

### `createTabsModel`

- Kind: function
- Declaration module: `ui/models.d.ts`

```ts
export declare function createTabsModel(ids: readonly string[], initial?: string | undefined): TabsModel;
```

### `DisclosureModel`

- Kind: interface
- Declaration module: `ui/models.d.ts`

```ts
export interface DisclosureModel {
    readonly expanded: boolean;
    readonly state: Signal<boolean>;
    toggle(): void;
    open(): void;
    close(): void;
}
```

### `SliderModel`

- Kind: interface
- Declaration module: `ui/models.d.ts`

```ts
export interface SliderModel {
    readonly value: number;
    readonly state: Signal<number>;
    set(value: number): void;
    increment(step?: number): void;
    decrement(step?: number): void;
}
```

### `TabsModel`

- Kind: interface
- Declaration module: `ui/models.d.ts`

```ts
export interface TabsModel {
    readonly selected: string;
    readonly state: Signal<string>;
    select(id: string): void;
    next(): void;
    previous(): void;
}
```

### `createTransition`

- Kind: function
- Declaration module: `ui/transitions.d.ts`

```ts
export declare function createTransition(from: MotionState, to: MotionState, config?: MotionConfig): UITransition;
```

### `enterExit`

- Kind: function
- Declaration module: `ui/transitions.d.ts`

```ts
export declare function enterExit(enter: MotionState, exit: MotionState, config?: MotionConfig): {
    readonly enter: UITransition;
    readonly exit: UITransition;
};
```

### `UITransition`

- Kind: interface
- Declaration module: `ui/transitions.d.ts`

```ts
export interface UITransition {
    readonly from: MotionState;
    readonly to: MotionState;
    readonly config: MotionConfig;
}
```

## variations

### `applyVariation`

- Kind: function
- Declaration module: `variations/index.d.ts`

```ts
export declare function applyVariation<T extends Record<string, Readonly<Record<string, string | number>>>>(value: ReturnType<typeof V<T>>, name: keyof T): T[keyof T];
```

### `createVariation`

- Kind: const
- Declaration module: `variations/index.d.ts`

```ts
export declare const createVariation: typeof variation;
```

### `mergeVariations`

- Kind: function
- Declaration module: `variations/index.d.ts`

```ts
export declare function mergeVariations<T extends Record<string, Readonly<Record<string, string | number>>>, U extends Record<string, Readonly<Record<string, string | number>>>>(left: T, right: U): import("../motion/variation.js").Variation<T & U> & Readonly<T & U>;
```

### `resolveVariation`

- Kind: function
- Declaration module: `variations/index.d.ts`

```ts
export declare function resolveVariation<T extends Record<string, Readonly<Record<string, string | number>>>>(value: ReturnType<typeof V<T>>, name: keyof T): T[keyof T];
```

### `V`

- Kind: re-export
- Declaration module: `variations/index.d.ts`

```ts
export { V } from '../motion/variation.js';
```

### `variants`

- Kind: const
- Declaration module: `variations/index.d.ts`

```ts
export declare const variants: typeof variation;
```

### `variation`

- Kind: function
- Declaration module: `variations/index.d.ts`

```ts
export declare function variation<T extends Record<string, Readonly<Record<string, string | number>>>>(states: T): import("../motion/variation.js").Variation<T> & Readonly<T>;
```

