# API reference map

The package `exports` map defines the supported public imports. The website build generates its searchable module and symbol indexes from the installed sibling package manifest and built TypeScript declarations. Declaration files remain authoritative for complete parameter, generic, and return types.

Browse modules at `/api/modules/`, or filter the generated declaration catalog at `/api/functions/`, `/api/classes/`, `/api/interfaces/`, and `/api/types/`. The legacy-friendly `/apis/modules/` route opens the module list as well.

| Import | Purpose |
|---|---|
| `velocex` | Curated root namespace and commonly used APIs |
| `velocex/core` | Signals, computed values, stores, constraints, schemas, and tables |
| `velocex/math` | Scalar mathematics |
| `velocex/nd` | Dense/sparse vectors, matrices, and integration |
| `velocex/physics` | Springs, forces, bodies, and velocity tracking |
| `velocex/motion` | Controllers, variations, animation sequences, and timelines |
| `velocex/sequences` | Standalone asynchronous task sequences |
| `velocex/variations` | Immutable named variation maps |
| `velocex/adapters` | Typed adapters, registries, capability resolution, and bindings |
| `velocex/react` | Optional React hooks; React remains application-owned |
| `velocex/react-aria` | Bridges for React Aria namespaces supplied by the application |
| `velocex/motion-driver` | Contracts for application-supplied motion drivers |
| `velocex/interaction` | Framework-independent DOM interaction and accessibility helpers |
| `velocex/ui` | Framework-independent UI state models |
| `velocex/performance` | Scheduling, measurement, caching, and memoization |
| `velocex/devtools` | Diagnostics, inspection, and profiling |
| `velocex/strings` | String formatting and transformation utilities |
| `velocex/collections` | Collection transformation utilities |
| `velocex/events` | Event emitters and disposable listener helpers |
| `velocex/geometry` | Geometry primitives and calculations |
| `velocex/cli` | CLI library exports |
| `velocex/react-dom` | React DOM namespace and lifecycle bridge |
