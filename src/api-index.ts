// Generated from node_modules/velocex; do not edit by hand.
export const apiModules = [
  {
    "path": "velocex",
    "description": "Curated root namespace and commonly used APIs."
  },
  {
    "path": "velocex/core",
    "description": "Signals, computed values, stores, constraints, schemas, and tables."
  },
  {
    "path": "velocex/math",
    "description": "Scalar mathematics."
  },
  {
    "path": "velocex/nd",
    "description": "Dense and sparse vectors, matrices, and integration."
  },
  {
    "path": "velocex/physics",
    "description": "Springs, forces, bodies, and velocity tracking."
  },
  {
    "path": "velocex/motion",
    "description": "Motion controllers, keyframes, variations, sequences, and timelines."
  },
  {
    "path": "velocex/sequences",
    "description": "Standalone asynchronous task sequences."
  },
  {
    "path": "velocex/variations",
    "description": "Immutable named variation maps."
  },
  {
    "path": "velocex/adapters",
    "description": "Typed adapters, registries, capability resolution, and bindings."
  },
  {
    "path": "velocex/react",
    "description": "Optional React hooks; React remains application-owned."
  },
  {
    "path": "velocex/react-aria",
    "description": "Bridges for React Aria namespaces supplied by the application."
  },
  {
    "path": "velocex/motion-driver",
    "description": "Contracts for application-supplied motion drivers."
  },
  {
    "path": "velocex/interaction",
    "description": "Framework-independent DOM interaction and accessibility helpers."
  },
  {
    "path": "velocex/ui",
    "description": "Framework-independent UI state models."
  },
  {
    "path": "velocex/performance",
    "description": "Scheduling, measurement, caching, and memoization."
  },
  {
    "path": "velocex/devtools",
    "description": "Diagnostics, inspection, and profiling."
  },
  {
    "path": "velocex/strings",
    "description": "String formatting and transformation utilities."
  },
  {
    "path": "velocex/collections",
    "description": "Collection transformation utilities."
  },
  {
    "path": "velocex/events",
    "description": "Event emitters and disposable listener helpers."
  },
  {
    "path": "velocex/geometry",
    "description": "Geometry primitives and calculations."
  },
  {
    "path": "velocex/cli",
    "description": "CLI library exports."
  },
  {
    "path": "velocex/react-dom",
    "description": "React DOM namespace and lifecycle bridge."
  }
] as const;
export const apiSymbols = [
  {
    "name": "AdapterCategory",
    "path": "adapters/adapter.d.ts",
    "kind": "type"
  },
  {
    "name": "AdapterDefinition",
    "path": "adapters/adapter.d.ts",
    "kind": "interface"
  },
  {
    "name": "createAdapter",
    "path": "adapters/adapter.d.ts",
    "kind": "function"
  },
  {
    "name": "VelocexAdapter",
    "path": "adapters/adapter.d.ts",
    "kind": "interface"
  },
  {
    "name": "adapt",
    "path": "adapters/binding.d.ts",
    "kind": "const"
  },
  {
    "name": "bind",
    "path": "adapters/binding.d.ts",
    "kind": "function"
  },
  {
    "name": "BindingDescriptor",
    "path": "adapters/binding.d.ts",
    "kind": "interface"
  },
  {
    "name": "BindingOptions",
    "path": "adapters/binding.d.ts",
    "kind": "interface"
  },
  {
    "name": "AdapterCapabilities",
    "path": "adapters/capabilities.d.ts",
    "kind": "const"
  },
  {
    "name": "AdapterCapability",
    "path": "adapters/capabilities.d.ts",
    "kind": "type"
  },
  {
    "name": "hasCapabilities",
    "path": "adapters/capabilities.d.ts",
    "kind": "function"
  },
  {
    "name": "missingCapabilities",
    "path": "adapters/capabilities.d.ts",
    "kind": "function"
  },
  {
    "name": "AriaAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "function"
  },
  {
    "name": "DOMAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "re-export"
  },
  {
    "name": "FunctionAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "function"
  },
  {
    "name": "HookAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "function"
  },
  {
    "name": "PhysicsAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "function"
  },
  {
    "name": "ReactAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "function"
  },
  {
    "name": "RendererAdapter",
    "path": "adapters/factory.d.ts",
    "kind": "function"
  },
  {
    "name": "defaultAdapterRegistry",
    "path": "adapters/global-registry.d.ts",
    "kind": "const"
  },
  {
    "name": "registerAdapter",
    "path": "adapters/global-registry.d.ts",
    "kind": "function"
  },
  {
    "name": "resolveAdapter",
    "path": "adapters/global-registry.d.ts",
    "kind": "function"
  },
  {
    "name": "unregisterAdapter",
    "path": "adapters/global-registry.d.ts",
    "kind": "function"
  },
  {
    "name": "adapt",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "Adapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "AdapterCapabilities",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "AdapterRegistry",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "AdapterResolver",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "AriaAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "bind",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "createAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "createNamespaceBridge",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "defaultAdapterRegistry",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "DOMAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "FunctionAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "hasCapabilities",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "HookAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "missingCapabilities",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "PhysicsAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "ReactAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "registerAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "RendererAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "resolveAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "unregisterAdapter",
    "path": "adapters/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "createNamespaceBridge",
    "path": "adapters/namespace.d.ts",
    "kind": "function"
  },
  {
    "name": "NamespaceBridge",
    "path": "adapters/namespace.d.ts",
    "kind": "interface"
  },
  {
    "name": "AdapterRegistry",
    "path": "adapters/registry.d.ts",
    "kind": "class"
  },
  {
    "name": "RegisteredAdapter",
    "path": "adapters/registry.d.ts",
    "kind": "interface"
  },
  {
    "name": "AdapterResolver",
    "path": "adapters/resolver.d.ts",
    "kind": "class"
  },
  {
    "name": "CLI_COMMANDS",
    "path": "cli/index.d.ts",
    "kind": "const"
  },
  {
    "name": "parseCommand",
    "path": "cli/index.d.ts",
    "kind": "function"
  },
  {
    "name": "ParsedCommand",
    "path": "cli/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "VelocexCommand",
    "path": "cli/index.d.ts",
    "kind": "type"
  },
  {
    "name": "chunk",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "groupBy",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "partition",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "range",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "shuffle",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "unique",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "zip",
    "path": "collections/arrays.d.ts",
    "kind": "function"
  },
  {
    "name": "deepClone",
    "path": "collections/objects.d.ts",
    "kind": "function"
  },
  {
    "name": "deepFreeze",
    "path": "collections/objects.d.ts",
    "kind": "function"
  },
  {
    "name": "isPlainObject",
    "path": "collections/objects.d.ts",
    "kind": "function"
  },
  {
    "name": "mergeDeep",
    "path": "collections/objects.d.ts",
    "kind": "function"
  },
  {
    "name": "omit",
    "path": "collections/objects.d.ts",
    "kind": "function"
  },
  {
    "name": "pick",
    "path": "collections/objects.d.ts",
    "kind": "function"
  },
  {
    "name": "computed",
    "path": "core/computed.d.ts",
    "kind": "function"
  },
  {
    "name": "ComputedSignal",
    "path": "core/computed.d.ts",
    "kind": "interface"
  },
  {
    "name": "constrain",
    "path": "core/constrain.d.ts",
    "kind": "function"
  },
  {
    "name": "ConstrainedSignal",
    "path": "core/constrain.d.ts",
    "kind": "interface"
  },
  {
    "name": "NumericRange",
    "path": "core/constrain.d.ts",
    "kind": "interface"
  },
  {
    "name": "approximately",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "average",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "batch",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "batchSignals",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "clamp",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "computed",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "constrain",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "createStore",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "degrees",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "derive",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "distance",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "effect",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "ifElse",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "interpolate",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "inverseLerp",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "lerp",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "magnitude",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "max",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "median",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "min",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "normalize",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "radians",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "readonly",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "remap",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "roundTo",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "schema",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "schemaField",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "signal",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "smootherstep",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "smoothstep",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "standardDeviation",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "store",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "subscribe",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "sum",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "table",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "transaction",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "unsubscribe",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "untrack",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "variance",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "velo",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "watch",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "withinRange",
    "path": "core/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "approximately",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "average",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "clamp",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "degrees",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "distance",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "ifElse",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "interpolate",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "inverseLerp",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "lerp",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "magnitude",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "max",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "median",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "min",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "normalize",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "radians",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "remap",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "roundTo",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "smootherstep",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "smoothstep",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "standardDeviation",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "sum",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "variance",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "withinRange",
    "path": "core/math.d.ts",
    "kind": "function"
  },
  {
    "name": "batch",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "createStore",
    "path": "core/reactivity.d.ts",
    "kind": "const"
  },
  {
    "name": "derive",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "effect",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "EffectOptions",
    "path": "core/reactivity.d.ts",
    "kind": "interface"
  },
  {
    "name": "ReactiveEffect",
    "path": "core/reactivity.d.ts",
    "kind": "interface"
  },
  {
    "name": "readonly",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "store",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "Store",
    "path": "core/reactivity.d.ts",
    "kind": "interface"
  },
  {
    "name": "subscribe",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "transaction",
    "path": "core/reactivity.d.ts",
    "kind": "const"
  },
  {
    "name": "unsubscribe",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "untrack",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "watch",
    "path": "core/reactivity.d.ts",
    "kind": "function"
  },
  {
    "name": "WatchOptions",
    "path": "core/reactivity.d.ts",
    "kind": "interface"
  },
  {
    "name": "schema",
    "path": "core/schema.d.ts",
    "kind": "function"
  },
  {
    "name": "schemaField",
    "path": "core/schema.d.ts",
    "kind": "const"
  },
  {
    "name": "SchemaField",
    "path": "core/schema.d.ts",
    "kind": "interface"
  },
  {
    "name": "SchemaResult",
    "path": "core/schema.d.ts",
    "kind": "interface"
  },
  {
    "name": "SchemaShape",
    "path": "core/schema.d.ts",
    "kind": "type"
  },
  {
    "name": "VeloSchema",
    "path": "core/schema.d.ts",
    "kind": "interface"
  },
  {
    "name": "batchSignals",
    "path": "core/signal.d.ts",
    "kind": "function"
  },
  {
    "name": "ReadonlySignal",
    "path": "core/signal.d.ts",
    "kind": "interface"
  },
  {
    "name": "signal",
    "path": "core/signal.d.ts",
    "kind": "const"
  },
  {
    "name": "Signal",
    "path": "core/signal.d.ts",
    "kind": "interface"
  },
  {
    "name": "SignalListener",
    "path": "core/signal.d.ts",
    "kind": "type"
  },
  {
    "name": "Unsubscribe",
    "path": "core/signal.d.ts",
    "kind": "type"
  },
  {
    "name": "velo",
    "path": "core/signal.d.ts",
    "kind": "function"
  },
  {
    "name": "ReactiveTable",
    "path": "core/table.d.ts",
    "kind": "interface"
  },
  {
    "name": "table",
    "path": "core/table.d.ts",
    "kind": "function"
  },
  {
    "name": "TableListener",
    "path": "core/table.d.ts",
    "kind": "type"
  },
  {
    "name": "TableRow",
    "path": "core/table.d.ts",
    "kind": "type"
  },
  {
    "name": "enableDebug",
    "path": "devtools/debug.d.ts",
    "kind": "function"
  },
  {
    "name": "inspect",
    "path": "devtools/debug.d.ts",
    "kind": "function"
  },
  {
    "name": "isDebugEnabled",
    "path": "devtools/debug.d.ts",
    "kind": "function"
  },
  {
    "name": "profile",
    "path": "devtools/debug.d.ts",
    "kind": "function"
  },
  {
    "name": "profileReport",
    "path": "devtools/debug.d.ts",
    "kind": "function"
  },
  {
    "name": "ProfileToken",
    "path": "devtools/debug.d.ts",
    "kind": "interface"
  },
  {
    "name": "assertCapabilities",
    "path": "devtools/diagnostics.d.ts",
    "kind": "function"
  },
  {
    "name": "diagnoseRuntime",
    "path": "devtools/diagnostics.d.ts",
    "kind": "function"
  },
  {
    "name": "Diagnostic",
    "path": "devtools/diagnostics.d.ts",
    "kind": "interface"
  },
  {
    "name": "DiagnosticReport",
    "path": "devtools/diagnostics.d.ts",
    "kind": "interface"
  },
  {
    "name": "enableDebug",
    "path": "devtools/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "inspectTarget",
    "path": "devtools/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "isDebugEnabled",
    "path": "devtools/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "profile",
    "path": "devtools/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "profileReport",
    "path": "devtools/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "inspect",
    "path": "devtools/inspector.d.ts",
    "kind": "function"
  },
  {
    "name": "Inspectable",
    "path": "devtools/inspector.d.ts",
    "kind": "interface"
  },
  {
    "name": "InspectionReport",
    "path": "devtools/inspector.d.ts",
    "kind": "interface"
  },
  {
    "name": "snapshot",
    "path": "devtools/inspector.d.ts",
    "kind": "function"
  },
  {
    "name": "createLogger",
    "path": "devtools/logger.d.ts",
    "kind": "function"
  },
  {
    "name": "Logger",
    "path": "devtools/logger.d.ts",
    "kind": "interface"
  },
  {
    "name": "LogLevel",
    "path": "devtools/logger.d.ts",
    "kind": "type"
  },
  {
    "name": "LogRecord",
    "path": "devtools/logger.d.ts",
    "kind": "interface"
  },
  {
    "name": "ProfileEntry",
    "path": "devtools/profiler.d.ts",
    "kind": "interface"
  },
  {
    "name": "Profiler",
    "path": "devtools/profiler.d.ts",
    "kind": "class"
  },
  {
    "name": "Emitter",
    "path": "events/emitter.d.ts",
    "kind": "class"
  },
  {
    "name": "EventListener",
    "path": "events/emitter.d.ts",
    "kind": "type"
  },
  {
    "name": "EventMap",
    "path": "events/emitter.d.ts",
    "kind": "type"
  },
  {
    "name": "composeDisposables",
    "path": "events/listener.d.ts",
    "kind": "function"
  },
  {
    "name": "Disposable",
    "path": "events/listener.d.ts",
    "kind": "interface"
  },
  {
    "name": "listen",
    "path": "events/listener.d.ts",
    "kind": "function"
  },
  {
    "name": "constrain",
    "path": "geometry/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "area",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "center",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "constrainPoint",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "containsPoint",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "intersects",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "point",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "Point2D",
    "path": "geometry/shape.d.ts",
    "kind": "interface"
  },
  {
    "name": "rect",
    "path": "geometry/shape.d.ts",
    "kind": "function"
  },
  {
    "name": "Rect",
    "path": "geometry/shape.d.ts",
    "kind": "interface"
  },
  {
    "name": "shape",
    "path": "geometry/shape.d.ts",
    "kind": "const"
  },
  {
    "name": "add",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "applyMatrix",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "applyVariation",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "area",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "center",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "chain",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "containsPoint",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "createVariation",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "cross",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "differentiate",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "divide",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "dot",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "identity",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integrate",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integrateArray",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integratePosition",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integrateScalar",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integrateVelocity",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "interpolateVector",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "intersects",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "lerpVector",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "loop",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "matrix",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "MAX_VECTOR_DIMENSIONS",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "mergeVariations",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "multiply",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "multiplyMatrices",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "normalizeVector",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "point",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "project",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "rect",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "reflect",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "repeat",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "repeatTask",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "resolveVariation",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "rotate",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "rotation2D",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "scale2D",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "shape",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "subtract",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "translate",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "translation2D",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "transpose",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "variants",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "variation",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vc",
    "path": "index.d.ts",
    "kind": "const"
  },
  {
    "name": "vec",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vec1",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vec2",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vec3",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vec4",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vecND",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vectorDistance",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vectorFrom",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vectorMagnitude",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vectorScale",
    "path": "index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "announce",
    "path": "interaction/accessibility.d.ts",
    "kind": "function"
  },
  {
    "name": "isFocusVisible",
    "path": "interaction/accessibility.d.ts",
    "kind": "function"
  },
  {
    "name": "prefersReducedMotion",
    "path": "interaction/accessibility.d.ts",
    "kind": "function"
  },
  {
    "name": "reducedMotion",
    "path": "interaction/accessibility.d.ts",
    "kind": "function"
  },
  {
    "name": "ReducedMotionPreference",
    "path": "interaction/accessibility.d.ts",
    "kind": "interface"
  },
  {
    "name": "setInert",
    "path": "interaction/accessibility.d.ts",
    "kind": "function"
  },
  {
    "name": "installFocusVisible",
    "path": "interaction/focus-visible.d.ts",
    "kind": "function"
  },
  {
    "name": "bindDrag",
    "path": "interaction/gestures.d.ts",
    "kind": "function"
  },
  {
    "name": "bindHover",
    "path": "interaction/gestures.d.ts",
    "kind": "function"
  },
  {
    "name": "bindPress",
    "path": "interaction/gestures.d.ts",
    "kind": "function"
  },
  {
    "name": "bindSwipe",
    "path": "interaction/gestures.d.ts",
    "kind": "function"
  },
  {
    "name": "DragOptions",
    "path": "interaction/gestures.d.ts",
    "kind": "interface"
  },
  {
    "name": "DragPoint",
    "path": "interaction/gestures.d.ts",
    "kind": "interface"
  },
  {
    "name": "gesture",
    "path": "interaction/gestures.d.ts",
    "kind": "const"
  },
  {
    "name": "GestureBinding",
    "path": "interaction/gestures.d.ts",
    "kind": "interface"
  },
  {
    "name": "PressOptions",
    "path": "interaction/gestures.d.ts",
    "kind": "interface"
  },
  {
    "name": "SwipeOptions",
    "path": "interaction/gestures.d.ts",
    "kind": "interface"
  },
  {
    "name": "installFocusVisible",
    "path": "interaction/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "focusFirst",
    "path": "interaction/navigation.d.ts",
    "kind": "function"
  },
  {
    "name": "focusLast",
    "path": "interaction/navigation.d.ts",
    "kind": "function"
  },
  {
    "name": "FocusOptions",
    "path": "interaction/navigation.d.ts",
    "kind": "interface"
  },
  {
    "name": "getFocusable",
    "path": "interaction/navigation.d.ts",
    "kind": "function"
  },
  {
    "name": "RovingFocusManager",
    "path": "interaction/navigation.d.ts",
    "kind": "class"
  },
  {
    "name": "bindAnimate",
    "path": "motion-driver/index.d.ts",
    "kind": "function"
  },
  {
    "name": "bindMotion",
    "path": "motion-driver/index.d.ts",
    "kind": "function"
  },
  {
    "name": "createMotionDriver",
    "path": "motion-driver/index.d.ts",
    "kind": "function"
  },
  {
    "name": "ExternalAnimate",
    "path": "motion-driver/index.d.ts",
    "kind": "type"
  },
  {
    "name": "ExternalAnimateKeyframes",
    "path": "motion-driver/index.d.ts",
    "kind": "type"
  },
  {
    "name": "ExternalAnimateResult",
    "path": "motion-driver/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "MotionComponentAdapter",
    "path": "motion-driver/index.d.ts",
    "kind": "const"
  },
  {
    "name": "MotionDriverAdapter",
    "path": "motion-driver/index.d.ts",
    "kind": "function"
  },
  {
    "name": "MotionTimelineAdapter",
    "path": "motion-driver/index.d.ts",
    "kind": "const"
  },
  {
    "name": "MotionValueAdapter",
    "path": "motion-driver/index.d.ts",
    "kind": "const"
  },
  {
    "name": "animate",
    "path": "motion/adapter.d.ts",
    "kind": "function"
  },
  {
    "name": "animation",
    "path": "motion/adapter.d.ts",
    "kind": "const"
  },
  {
    "name": "createAnimation",
    "path": "motion/adapter.d.ts",
    "kind": "const"
  },
  {
    "name": "MotionAdapter",
    "path": "motion/adapter.d.ts",
    "kind": "function"
  },
  {
    "name": "MotionController",
    "path": "motion/adapter.d.ts",
    "kind": "interface"
  },
  {
    "name": "MotionDriverBinding",
    "path": "motion/adapter.d.ts",
    "kind": "interface"
  },
  {
    "name": "MotionHookBinding",
    "path": "motion/adapter.d.ts",
    "kind": "interface"
  },
  {
    "name": "cubicBezier",
    "path": "motion/easing.d.ts",
    "kind": "function"
  },
  {
    "name": "ease",
    "path": "motion/easing.d.ts",
    "kind": "const"
  },
  {
    "name": "EasingFunction",
    "path": "motion/easing.d.ts",
    "kind": "type"
  },
  {
    "name": "resolveEasing",
    "path": "motion/easing.d.ts",
    "kind": "function"
  },
  {
    "name": "animate",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "animation",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "callbackStep",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "conditionalStep",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "createAnimation",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "cubicBezier",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "delay",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "ease",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "frame",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "frames",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "keyframes",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "MotionAdapter",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "MotionSequence",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "MotionTimeline",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "NativeDriver",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "pace",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "pacing",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "parallel",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "resolveEasing",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "sequence",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "serial",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "stagger",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "transition",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "transitions",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "V",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "wait",
    "path": "motion/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "frame",
    "path": "motion/keyframes.d.ts",
    "kind": "function"
  },
  {
    "name": "frames",
    "path": "motion/keyframes.d.ts",
    "kind": "const"
  },
  {
    "name": "keyframes",
    "path": "motion/keyframes.d.ts",
    "kind": "function"
  },
  {
    "name": "MotionKeyframe",
    "path": "motion/keyframes.d.ts",
    "kind": "interface"
  },
  {
    "name": "NativeDriver",
    "path": "motion/native-driver.d.ts",
    "kind": "class"
  },
  {
    "name": "callbackStep",
    "path": "motion/sequence.d.ts",
    "kind": "function"
  },
  {
    "name": "conditionalStep",
    "path": "motion/sequence.d.ts",
    "kind": "function"
  },
  {
    "name": "delay",
    "path": "motion/sequence.d.ts",
    "kind": "const"
  },
  {
    "name": "MotionSequence",
    "path": "motion/sequence.d.ts",
    "kind": "class"
  },
  {
    "name": "parallel",
    "path": "motion/sequence.d.ts",
    "kind": "function"
  },
  {
    "name": "sequence",
    "path": "motion/sequence.d.ts",
    "kind": "function"
  },
  {
    "name": "SequenceAnimationRunner",
    "path": "motion/sequence.d.ts",
    "kind": "type"
  },
  {
    "name": "SequenceTask",
    "path": "motion/sequence.d.ts",
    "kind": "type"
  },
  {
    "name": "serial",
    "path": "motion/sequence.d.ts",
    "kind": "function"
  },
  {
    "name": "wait",
    "path": "motion/sequence.d.ts",
    "kind": "function"
  },
  {
    "name": "MotionTimeline",
    "path": "motion/timeline.d.ts",
    "kind": "class"
  },
  {
    "name": "TimelineRunner",
    "path": "motion/timeline.d.ts",
    "kind": "interface"
  },
  {
    "name": "delay",
    "path": "motion/transitions.d.ts",
    "kind": "function"
  },
  {
    "name": "pace",
    "path": "motion/transitions.d.ts",
    "kind": "const"
  },
  {
    "name": "pacing",
    "path": "motion/transitions.d.ts",
    "kind": "const"
  },
  {
    "name": "stagger",
    "path": "motion/transitions.d.ts",
    "kind": "function"
  },
  {
    "name": "transition",
    "path": "motion/transitions.d.ts",
    "kind": "function"
  },
  {
    "name": "transitions",
    "path": "motion/transitions.d.ts",
    "kind": "const"
  },
  {
    "name": "MotionConfig",
    "path": "motion/types.d.ts",
    "kind": "interface"
  },
  {
    "name": "MotionDriver",
    "path": "motion/types.d.ts",
    "kind": "interface"
  },
  {
    "name": "MotionEasing",
    "path": "motion/types.d.ts",
    "kind": "type"
  },
  {
    "name": "MotionHandle",
    "path": "motion/types.d.ts",
    "kind": "interface"
  },
  {
    "name": "MotionState",
    "path": "motion/types.d.ts",
    "kind": "type"
  },
  {
    "name": "MotionTarget",
    "path": "motion/types.d.ts",
    "kind": "type"
  },
  {
    "name": "MotionValue",
    "path": "motion/types.d.ts",
    "kind": "type"
  },
  {
    "name": "ReducedMotionPolicy",
    "path": "motion/types.d.ts",
    "kind": "type"
  },
  {
    "name": "ResolvedMotionConfig",
    "path": "motion/types.d.ts",
    "kind": "interface"
  },
  {
    "name": "V",
    "path": "motion/variation.d.ts",
    "kind": "function"
  },
  {
    "name": "Variation",
    "path": "motion/variation.d.ts",
    "kind": "interface"
  },
  {
    "name": "VariationMap",
    "path": "motion/variation.d.ts",
    "kind": "type"
  },
  {
    "name": "rotate",
    "path": "nd/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "scale",
    "path": "nd/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "translate",
    "path": "nd/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "differentiate",
    "path": "nd/integrate.d.ts",
    "kind": "function"
  },
  {
    "name": "integrate",
    "path": "nd/integrate.d.ts",
    "kind": "function"
  },
  {
    "name": "integrateArray",
    "path": "nd/integrate.d.ts",
    "kind": "const"
  },
  {
    "name": "integratePosition",
    "path": "nd/integrate.d.ts",
    "kind": "function"
  },
  {
    "name": "integrateSamples",
    "path": "nd/integrate.d.ts",
    "kind": "function"
  },
  {
    "name": "integrateScalar",
    "path": "nd/integrate.d.ts",
    "kind": "function"
  },
  {
    "name": "integrateVelocity",
    "path": "nd/integrate.d.ts",
    "kind": "function"
  },
  {
    "name": "applyMatrix",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "identity",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "matrix",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "Matrix",
    "path": "nd/matrix.d.ts",
    "kind": "type"
  },
  {
    "name": "multiplyMatrices",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "rotation2D",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "scale2D",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "transform",
    "path": "nd/matrix.d.ts",
    "kind": "const"
  },
  {
    "name": "translation2D",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "transpose",
    "path": "nd/matrix.d.ts",
    "kind": "function"
  },
  {
    "name": "rotate",
    "path": "nd/transforms.d.ts",
    "kind": "function"
  },
  {
    "name": "scale",
    "path": "nd/transforms.d.ts",
    "kind": "function"
  },
  {
    "name": "translate",
    "path": "nd/transforms.d.ts",
    "kind": "function"
  },
  {
    "name": "add",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "cross",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "distance",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "divide",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "dot",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "interpolateVector",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "lerpVector",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "magnitude",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "MAX_VECTOR_DIMENSIONS",
    "path": "nd/vector.d.ts",
    "kind": "const"
  },
  {
    "name": "multiply",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "NDVector",
    "path": "nd/vector.d.ts",
    "kind": "interface"
  },
  {
    "name": "normalizeVector",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "project",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "reflect",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "scaleVector",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "SparseNDVector",
    "path": "nd/vector.d.ts",
    "kind": "interface"
  },
  {
    "name": "sparseVector",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "SparseVectorOptions",
    "path": "nd/vector.d.ts",
    "kind": "interface"
  },
  {
    "name": "subtract",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "vec",
    "path": "nd/vector.d.ts",
    "kind": "const"
  },
  {
    "name": "vec1",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "vec2",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "vec3",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "vec4",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "vecND",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "vectorFrom",
    "path": "nd/vector.d.ts",
    "kind": "function"
  },
  {
    "name": "createProfiler",
    "path": "performance/measurement.d.ts",
    "kind": "function"
  },
  {
    "name": "measure",
    "path": "performance/measurement.d.ts",
    "kind": "function"
  },
  {
    "name": "measureAsync",
    "path": "performance/measurement.d.ts",
    "kind": "function"
  },
  {
    "name": "Measurement",
    "path": "performance/measurement.d.ts",
    "kind": "interface"
  },
  {
    "name": "lruCache",
    "path": "performance/memoization.d.ts",
    "kind": "function"
  },
  {
    "name": "MemoCache",
    "path": "performance/memoization.d.ts",
    "kind": "interface"
  },
  {
    "name": "memoize",
    "path": "performance/memoization.d.ts",
    "kind": "function"
  },
  {
    "name": "createFrameScheduler",
    "path": "performance/scheduler.d.ts",
    "kind": "function"
  },
  {
    "name": "FrameCallback",
    "path": "performance/scheduler.d.ts",
    "kind": "type"
  },
  {
    "name": "FrameScheduler",
    "path": "performance/scheduler.d.ts",
    "kind": "interface"
  },
  {
    "name": "BodyOptions",
    "path": "physics/body.d.ts",
    "kind": "interface"
  },
  {
    "name": "createBody",
    "path": "physics/body.d.ts",
    "kind": "function"
  },
  {
    "name": "createSimulation",
    "path": "physics/body.d.ts",
    "kind": "function"
  },
  {
    "name": "PhysicsBody",
    "path": "physics/body.d.ts",
    "kind": "interface"
  },
  {
    "name": "Simulation",
    "path": "physics/body.d.ts",
    "kind": "interface"
  },
  {
    "name": "damping",
    "path": "physics/drag.d.ts",
    "kind": "function"
  },
  {
    "name": "friction",
    "path": "physics/drag.d.ts",
    "kind": "function"
  },
  {
    "name": "inertia",
    "path": "physics/drag.d.ts",
    "kind": "function"
  },
  {
    "name": "kineticEnergy",
    "path": "physics/drag.d.ts",
    "kind": "function"
  },
  {
    "name": "force",
    "path": "physics/forces.d.ts",
    "kind": "function"
  },
  {
    "name": "ForceOptions",
    "path": "physics/forces.d.ts",
    "kind": "interface"
  },
  {
    "name": "gravity",
    "path": "physics/forces.d.ts",
    "kind": "function"
  },
  {
    "name": "impulse",
    "path": "physics/forces.d.ts",
    "kind": "function"
  },
  {
    "name": "mass",
    "path": "physics/forces.d.ts",
    "kind": "function"
  },
  {
    "name": "momentum",
    "path": "physics/forces.d.ts",
    "kind": "function"
  },
  {
    "name": "acceleration",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "calculateVelocity",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "displacement",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "estimateVelocity",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integratePosition",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "integrateVelocity",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "position",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "scalarAcceleration",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "scalarVelocity",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "vectorFromKinematics",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "velocity",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "velocityTracker",
    "path": "physics/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "acceleration",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "displacement",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "estimateVelocity",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "position",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "scalarAcceleration",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "scalarVelocity",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "vectorFromKinematics",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "velocity",
    "path": "physics/kinematics.d.ts",
    "kind": "function"
  },
  {
    "name": "spring",
    "path": "physics/spring.d.ts",
    "kind": "function"
  },
  {
    "name": "SpringConfig",
    "path": "physics/spring.d.ts",
    "kind": "interface"
  },
  {
    "name": "SpringController",
    "path": "physics/spring.d.ts",
    "kind": "interface"
  },
  {
    "name": "SpringState",
    "path": "physics/spring.d.ts",
    "kind": "interface"
  },
  {
    "name": "velocity",
    "path": "physics/velocity-tracker.d.ts",
    "kind": "const"
  },
  {
    "name": "VelocitySample",
    "path": "physics/velocity-tracker.d.ts",
    "kind": "interface"
  },
  {
    "name": "velocityTracker",
    "path": "physics/velocity-tracker.d.ts",
    "kind": "function"
  },
  {
    "name": "VelocityTracker",
    "path": "physics/velocity-tracker.d.ts",
    "kind": "interface"
  },
  {
    "name": "VelocityTrackerOptions",
    "path": "physics/velocity-tracker.d.ts",
    "kind": "interface"
  },
  {
    "name": "AriaAdapter",
    "path": "react-aria/index.d.ts",
    "kind": "function"
  },
  {
    "name": "AriaAdapterInput",
    "path": "react-aria/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "AriaBridge",
    "path": "react-aria/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "ariaCapabilities",
    "path": "react-aria/index.d.ts",
    "kind": "function"
  },
  {
    "name": "ReactAriaAdapter",
    "path": "react-aria/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "DOMAdapter",
    "path": "react-dom/index.d.ts",
    "kind": "function"
  },
  {
    "name": "DOMAdapterInput",
    "path": "react-dom/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "DOMBridge",
    "path": "react-dom/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "DOMObservation",
    "path": "react-dom/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "createReactBridge",
    "path": "react/bridge.d.ts",
    "kind": "function"
  },
  {
    "name": "REACT_CAPABILITY_EXPORTS",
    "path": "react/bridge.d.ts",
    "kind": "const"
  },
  {
    "name": "ReactBridge",
    "path": "react/bridge.d.ts",
    "kind": "interface"
  },
  {
    "name": "createReactBridge",
    "path": "react/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "REACT_CAPABILITY_EXPORTS",
    "path": "react/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "ReactMotionControls",
    "path": "react/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "ReactSequenceControls",
    "path": "react/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "useAdapter",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useAdapterBinding",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useConstraint",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useDrag",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useFocus",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useHover",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useMotionAdapter",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "usePress",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useReducedMotion",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useSpring",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useTable",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useTimeline",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVelo",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVelocex",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVelocexMotion",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVelocexSequence",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVelocexVariation",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVelocity",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVeloComputed",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVeloState",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "useVeloStateSignal",
    "path": "react/index.d.ts",
    "kind": "const"
  },
  {
    "name": "useVeloStore",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "VelocexContext",
    "path": "react/index.d.ts",
    "kind": "const"
  },
  {
    "name": "VelocexContextValue",
    "path": "react/index.d.ts",
    "kind": "interface"
  },
  {
    "name": "VelocexProvider",
    "path": "react/index.d.ts",
    "kind": "function"
  },
  {
    "name": "callbackStep",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "chain",
    "path": "sequences/index.d.ts",
    "kind": "function"
  },
  {
    "name": "conditionalStep",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "delay",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "loop",
    "path": "sequences/index.d.ts",
    "kind": "const"
  },
  {
    "name": "MotionSequence",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "parallel",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "repeat",
    "path": "sequences/index.d.ts",
    "kind": "const"
  },
  {
    "name": "repeatTask",
    "path": "sequences/index.d.ts",
    "kind": "function"
  },
  {
    "name": "sequence",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "serial",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "wait",
    "path": "sequences/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "camelCase",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "escapeRegExp",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "formatNumber",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "FormatOptions",
    "path": "strings/format.d.ts",
    "kind": "interface"
  },
  {
    "name": "kebabCase",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "slugify",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "titleCase",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "truncate",
    "path": "strings/format.d.ts",
    "kind": "function"
  },
  {
    "name": "StringToken",
    "path": "strings/tokenize.d.ts",
    "kind": "interface"
  },
  {
    "name": "tokenize",
    "path": "strings/tokenize.d.ts",
    "kind": "function"
  },
  {
    "name": "TokenKind",
    "path": "strings/tokenize.d.ts",
    "kind": "type"
  },
  {
    "name": "words",
    "path": "strings/tokenize.d.ts",
    "kind": "function"
  },
  {
    "name": "replaceAll",
    "path": "strings/transform.d.ts",
    "kind": "function"
  },
  {
    "name": "stripControlCharacters",
    "path": "strings/transform.d.ts",
    "kind": "function"
  },
  {
    "name": "transform",
    "path": "strings/transform.d.ts",
    "kind": "const"
  },
  {
    "name": "fade",
    "path": "ui/effects.d.ts",
    "kind": "function"
  },
  {
    "name": "scale",
    "path": "ui/effects.d.ts",
    "kind": "function"
  },
  {
    "name": "slide",
    "path": "ui/effects.d.ts",
    "kind": "function"
  },
  {
    "name": "staggerStates",
    "path": "ui/effects.d.ts",
    "kind": "function"
  },
  {
    "name": "createDisclosure",
    "path": "ui/models.d.ts",
    "kind": "function"
  },
  {
    "name": "createSliderModel",
    "path": "ui/models.d.ts",
    "kind": "function"
  },
  {
    "name": "createTabsModel",
    "path": "ui/models.d.ts",
    "kind": "function"
  },
  {
    "name": "DisclosureModel",
    "path": "ui/models.d.ts",
    "kind": "interface"
  },
  {
    "name": "SliderModel",
    "path": "ui/models.d.ts",
    "kind": "interface"
  },
  {
    "name": "TabsModel",
    "path": "ui/models.d.ts",
    "kind": "interface"
  },
  {
    "name": "createTransition",
    "path": "ui/transitions.d.ts",
    "kind": "function"
  },
  {
    "name": "enterExit",
    "path": "ui/transitions.d.ts",
    "kind": "function"
  },
  {
    "name": "UITransition",
    "path": "ui/transitions.d.ts",
    "kind": "interface"
  },
  {
    "name": "applyVariation",
    "path": "variations/index.d.ts",
    "kind": "function"
  },
  {
    "name": "createVariation",
    "path": "variations/index.d.ts",
    "kind": "const"
  },
  {
    "name": "mergeVariations",
    "path": "variations/index.d.ts",
    "kind": "function"
  },
  {
    "name": "resolveVariation",
    "path": "variations/index.d.ts",
    "kind": "function"
  },
  {
    "name": "V",
    "path": "variations/index.d.ts",
    "kind": "re-export"
  },
  {
    "name": "variants",
    "path": "variations/index.d.ts",
    "kind": "const"
  },
  {
    "name": "variation",
    "path": "variations/index.d.ts",
    "kind": "function"
  }
] as const;
