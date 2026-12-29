# Velocex documentation website

The standalone documentation site for the Velocex TypeScript package. It provides learning guides, searchable generated API references, integration guidance, runnable examples, a package-backed playground, CLI documentation, and static deep-link pages for GitHub Pages.

The site consumes the real package from a sibling `velocex` project through `file:../velocex`. There is no checked-in `vendor/` copy. Its API catalog is generated from the package's `exports` map and built TypeScript declarations.

## Local development

Requirements: Node.js 18 or newer.
Run the following commands from the website project root; the two projects must be sibling folders.

```powershell
# Build the sibling package distribution first.
Set-Location ..\velocex
npm ci
npm run build

# Install and run the website.
Set-Location ..\velocex-website
npm ci
npm run dev
```

Open the local URL printed by Vite. The site uses the package's actual built runtime and declarations; arbitrary code is not evaluated in the playground.

```powershell
npm run typecheck
npm run build
npm test
npm run preview
```

`npm test` performs a production build and validates generated routes, package-derived API data, favicon integrity, and manual-only Pages configuration. Vite writes the static output to `dist\`.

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

The npm registry does not currently have a published `velocex` release. The local site can still be developed against the sibling package source; do not present the registry install command as available until an owner-approved release is published.
