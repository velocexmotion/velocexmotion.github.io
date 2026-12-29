# Velocex documentation website

The standalone documentation site for the Velocex TypeScript package. It provides learning guides, searchable generated API references, integration guidance, runnable examples, a package-backed playground, CLI documentation, and static deep-link pages for GitHub Pages.

The site consumes the real package from a sibling `velocex` project through `file:../velocex`.Its API catalog is generated from the package's `exports` map and built TypeScript declarations.

## Documentation routes

- `/learn/installation/`, `/learn/quick-start/`, `/learn/reactive-state/`, `/learn/motion/`, and other focused guides
- `/versions/`
- `/api/modules/`, `/api/functions/`, `/api/classes/`, `/api/interfaces/`, and `/api/types/`
- `/apis/react/`, `/apis/react-dom/`, and `/apis/react-aria/`
- `/integrations/motion/`, `/integrations/gsap/`, and `/integrations/react-spring/`
- `/examples/`, `/playground/`, `/cli/`, `/about/`, and `/roadmap/`

React, React DOM, React Aria, and third-party motion pages describe optional bridges; they do not claim to ship or certify those external packages. Velocex 0.1.0 includes a native Web Animations driver.

## GitHub Pages

The intended site URL is `https://velocexmotion.github.io/`. The website repository must be the root Pages repository named `velocexmotion.github.io`; the published links assume the site is served at the domain root.

The `Deploy Velocex documentation` workflow is `workflow_dispatch` only. It checks out this repository and the package repository as sibling folders, builds and tests both, then deploys the website output. Configure **Settings → Pages → Build and deployment → GitHub Actions** before manually dispatching it. A local build is not a deployment, and npm publishing is not part of this workflow.

