# Integration compatibility

Velocex adapters are bridges, not replacement implementations.

- React: pass the installed namespace to `vc.ReactAdapter(React)`. API support is detected from the namespace actually supplied; hooks remain subject to React's Rules of Hooks.
- React DOM: pass `react-dom`, `react-dom/client`, `react-dom/server` and `react-dom/static` namespaces separately to `DOMAdapter`.
- React Aria: pass `react-aria-components`, `react-aria` and optional `@react-aria/*` namespaces to `AriaAdapter`.
- Motion engines: use the native WAAPI driver or supply an explicit `MotionDriver`. This release does not ship certified GSAP, Motion, Framer Motion or React Spring drivers.

The adapter contract tests use fixture namespaces. They do not certify a matrix of real upstream versions. Consumers should test the exact package versions and runtime targets they deploy. Dedicated external motion drivers are not included in Velocex 0.1.0.
