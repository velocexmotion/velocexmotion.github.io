# Velocex website examples

These small examples use the website's local `velocex` package dependency, which resolves to the sibling package checkout during local development and to a separate package-repository checkout in GitHub Actions.

- `reactive-state.ts`: explicit signal dependencies and disposal.
- `motion-sequence.ts`: native Web Animations and sequence cleanup.
- `adapter-capabilities.ts`: deterministic capability lookup.

Run `npm run typecheck` from the website root to validate them against the package declarations.
