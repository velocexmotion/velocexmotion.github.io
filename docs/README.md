# Website documentation sources

The maintained website app, navigation, and guide content live under `src\`. The website's Vite build uses the real package in the sibling `velocex` folder; there is no vendored package copy. Run `npm run docs:api` after building the package to regenerate the searchable module and symbol indexes from `node_modules\velocex`.

`docs\API-SYMBOLS.md` is generated and should not be edited manually. `docs\API.md` and `docs\INTEGRATIONS.md` are maintained explanations; update them when public API or compatibility behavior changes.

## Public site

The intended user site is `https://velocexmotion.github.io/`. Static pages are generated for the routes in `src\content\`; the site is designed for a root GitHub Pages repository named `velocexmotion.github.io`.

The deployment workflow is manual-only. It checks out the website and package source into sibling directories, runs the package build and website tests, then uploads `dist\`. A local build is not a deployment. The package has not yet been published to npm, and documentation must not imply otherwise.
