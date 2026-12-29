import { apiModules } from '../api-index.js';

export interface DocPage { id: string; section: string; title: string; summary: string; html: string; terms: string[]; }
export const pages: DocPage[] = [
  {id:'intro',section:'Getting started',title:'Introduction',summary:'What Velocex coordinates and what it deliberately leaves to other libraries.',terms:['overview','toolkit','interoperability'],html:`<p>Velocex is a modular JavaScript and TypeScript toolkit for coordinating reactive state, mathematics, finite-dimensional numerical data, physics, motion and external UI ecosystems.</p><p>It is designed to sit <strong>beside</strong> the libraries you already use. It does not replace React, React DOM, React Aria, Motion, Framer Motion, GSAP or React Spring.</p><div class="note"><strong>Core runtime dependencies: zero.</strong> External integrations are supplied by your application and are detected at runtime.</div><h2>What it adds</h2><ul><li>Explicit signal subscriptions and computed values.</li><li>Dense and sparse vector operations for large finite dimensions.</li><li>Physics, velocity tracking and spring calculations.</li><li>Motion controllers, named variations, sequences and timelines.</li><li>Capability-aware bridges and resource lifecycle coordination.</li></ul>`},
  {id:'install',section:'Getting started',title:'Installation',summary:'Install the package and choose only the integrations your application needs.',terms:['npm','install','setup'],html:`<pre><code>npm install velocex</code></pre><div class="note"><strong>Try it today:</strong> The first npm release is being prepared. Clone the <a href="https://github.com/LoonCodeHunter/velocex" target="_blank" rel="noreferrer">source repository</a>, then run <code>npm ci</code> and <code>npm run build</code>. Use the install command above after release.</div><p>Velocex core has no runtime dependencies. Add React, React DOM, React Aria or an animation engine only when your application uses it.</p><h2>ES modules</h2><pre><code>import vc, { signal, computed, vec, MotionAdapter } from 'velocex';</code></pre><h2>Focused imports</h2><pre><code>import { vec, sparseVector } from 'velocex/nd';
import { MotionAdapter } from 'velocex/motion';
import { DOMAdapter } from 'velocex/react-dom';</code></pre><p>The package build emits TypeScript declarations for ESM and CommonJS consumers.</p>`},
  {id:'quickstart',section:'Getting started',title:'Quick start',summary:'Create reactive state, derive a value and calculate a vector.',terms:['signal','computed','vector','quickstart'],html:`<pre><code>import { signal, computed, vec } from 'velocex';

const count = signal(2);
const doubled = computed(() =&gt; count.value * 2, [count]);
const point = vec.nd(3);

count.value = 3;
console.log(doubled.value); // 6
console.log(point.toArray()); // [0, 0, 0]

doubled.dispose();
count.dispose();</code></pre><p>Computed values use explicit dependencies. Dispose long-lived signals and computed values when their owning scope ends.</p>`},
  {id:'why',section:'Getting started',title:'Why Velocex?',summary:'Use one coordination layer without replacing the tools that already own rendering and semantics.',terms:['why','design','philosophy'],html:`<h2>One coordination layer, many specialist engines</h2><p>Frameworks own rendering. Accessibility libraries own interaction semantics. Animation engines own their animation models. Velocex coordinates state, lifecycle, numerical operations and motion intent across those boundaries.</p><ul><li><strong>Bring your own dependencies:</strong> no surprise framework installation.</li><li><strong>Capability detection:</strong> unavailable APIs are reported as unavailable.</li><li><strong>Explicit ownership:</strong> adapters and controllers expose cleanup paths.</li><li><strong>Small focused entry points:</strong> import only what you use.</li></ul>`},
  {id:'reactive',section:'Learn',title:'Reactive state',summary:'Signals and explicit computed values with deterministic disposal.',terms:['signal','computed','reactivity','state'],html:`<h2>signal(value)</h2><p>Creates a writable signal with a synchronous <code>.value</code> property and ordered subscriptions. Subscribers can unsubscribe; the signal can be disposed.</p><h2>computed(getter, dependencies)</h2><p>Creates a read-only signal derived from an explicit dependency list. The getter is rerun when a dependency changes.</p><pre><code>const price = signal(10);
const quantity = signal(3);
const total = computed(() =&gt; price.value * quantity.value, [price, quantity]);

console.log(total.value); // 30</code></pre><p>Computed getters should be pure. Velocex does not infer dependencies by tracking arbitrary property reads.</p>`},
  {id:'vectors',section:'Learn',title:'N-dimensional vectors',summary:'Dense numerical vectors and sparse vectors for very large finite spaces.',terms:['nd','vector','sparse','dense','math'],html:`<h2>Dense vectors</h2><pre><code>const position = vec.nd(3);
const velocity = vec.from([1, 0, -2]);
const next = position.add(velocity).scale(0.5);</code></pre><p>Dense vectors use <code>Float64Array</code> storage and are limited to the documented allocation ceiling.</p><h2>Sparse vectors</h2><pre><code>const sparse = vec.sparse({
  dimensions: 1_000_000_000,
  entries: [[12, 4], [999_999_999, -2]]
});
console.log(sparse.dot(sparse));</code></pre><p>Sparse vectors store only non-zero coordinates. Their dimensions are large but finite safe integers. Converting a huge sparse vector to a dense array is intentionally rejected.</p>`},
  {id:'physics',section:'Learn',title:'Physics',summary:'Springs, kinematics, forces, bodies and velocity tracking.',terms:['physics','spring','velocity','force'],html:`<p>The physics modules provide reusable numerical helpers rather than a full game or rigid-body engine.</p><ul><li>Spring controllers with configurable damping and stiffness.</li><li>Velocity tracking with smoothing and reset.</li><li>Position and velocity integration.</li><li>Forces, drag, momentum and simple bodies.</li></ul><pre><code>import { spring, velocityTracker } from 'velocex/physics';
const springValue = spring({ stiffness: 180, damping: 22 });
const tracker = velocityTracker();</code></pre>`},
  {id:'motion',section:'Learn',title:'Motion orchestration',summary:'A controller coordinates animation drivers, state, lifecycle and cancellation.',terms:['motion','animate','driver','waapi','keyframes'],html:`<p><code>MotionAdapter()</code> creates a controller. The default driver is the native Web Animations API and requires a target with <code>Element.animate()</code>.</p><pre><code>const motion = MotionAdapter({ duration: 240, easing: 'ease-out' });
const entrance = keyframes(
  frame({ opacity: 0, transform: 'translateY(8px)' }, 0),
  frame({ opacity: 1, transform: 'translateY(0)' }, 1)
);
await motion.animateKeyframes(element, entrance).finished;
await motion.timeline().addKeyframes(element, entrance, { at: 0 }).play();
motion.dispose();</code></pre><p>Import <code>MotionAdapter</code>, <code>keyframes</code> and <code>frame</code> from <code>velocex/motion</code>. Timelines also accept final-state animations with <code>add()</code>; their start offsets pause correctly with the timeline.</p><p>MotionState values are numeric or string style values. Velocex does not automatically translate every external engine's concepts into this shape. Custom drivers must implement <code>animateKeyframes()</code> to opt into keyframe execution.</p>`},
  {id:'variations',section:'Learn',title:'Variations',summary:'Name and resolve reusable visual states.',terms:['variation','V','states'],html:`<pre><code>const button = motion.V({
  idle: { opacity: 0.72, transform: 'scale(1)' },
  hover: { opacity: 1, transform: 'scale(1.04)' },
  press: { transform: 'scale(0.97)' }
});

await motion.animate(element, button.get('hover'));</code></pre><p>Variations are immutable state maps. They do not attach event handlers or render UI by themselves.</p>`},
  {id:'sequences',section:'Learn',title:'Animation sequences',summary:'Compose serial, parallel, delayed and conditional tasks with cancellation.',terms:['sequence','timeline','parallel','wait'],html:`<pre><code>const intro = motion.sequence()
  .animate('#heading', { opacity: 1 })
  .wait(180)
  .animate('#action', { opacity: 1 });

await intro.play();</code></pre><p>Sequences can be replayed, paused, resumed, cancelled and restarted. Parallel task failures abort sibling work and preserve the original error.</p>`},
  {id:'adapters',section:'Learn',title:'Adapter infrastructure',summary:'Typed bridges, capability discovery and lifecycle-safe registration.',terms:['adapter','registry','capabilities','bind'],html:`<p>Adapters describe the external capability they connect. The registry rejects duplicate IDs and calls optional disposal hooks when entries are removed.</p><pre><code>const registry = new AdapterRegistry();
registry.register(adapter);
const matches = registry.findByCapability('animation');</code></pre><p><code>bind(fn)</code> records metadata without executing the supplied function. This is important for React hooks, which must only execute during valid React rendering.</p>`},
  {id:'react',section:'Integrations',title:'React',summary:'Bridge the installed React namespace and use lifecycle-aware Velocex hooks.',terms:['react','hooks','strict mode','useVelo'],html:`<p>Install React in your application. The root Velocex import does not import React.</p><pre><code>import * as React from 'react';
import vc from 'velocex';

const react = vc.ReactAdapter(React);
react.supports('hooks');
react.supports('context');
react.has('useOptimistic');</code></pre><p>The bridge exposes the exact supplied React namespace and detects APIs present in that installed version. It does not claim every React API exists in every release.</p><p>The optional <code>velocex/react</code> entry includes hooks such as <code>useVelo</code>, <code>useVelocexMotion</code> and <code>useVelocexSequence</code>. Run them only inside React component or custom-hook render paths.</p>`},
  {id:'react-dom',section:'Integrations',title:'React DOM',summary:'Keep React DOM client, server and static namespaces separate.',terms:['react-dom','portal','hydration','ssr','resizeobserver'],html:`<pre><code>import * as ReactDOM from 'react-dom';
import * as Client from 'react-dom/client';
import * as Server from 'react-dom/server';
import { DOMAdapter } from 'velocex/react-dom';

const dom = DOMAdapter({ dom: ReactDOM, client: Client, server: Server });
dom.supports('clientRendering');
dom.supports('serverRendering');</code></pre><p>React DOM remains the renderer. Velocex adds namespace capability discovery, ResizeObserver and MutationObserver coordination, animation-target binding and cleanup. Browser-only observation methods are unavailable during SSR.</p>`},
  {id:'react-aria',section:'Integrations',title:'React Aria',summary:'Preserve accessible components and hooks while coordinating motion.',terms:['react aria','accessibility','keyboard','focus'],html:`<pre><code>import * as Components from 'react-aria-components';
import * as Hooks from 'react-aria';
import { AriaAdapter } from 'velocex/react-aria';

const aria = AriaAdapter({ components: Components, hooks: Hooks });
aria.supports('focus');
aria.has('Button');</code></pre><p>Pass additional <code>@react-aria/*</code> namespaces through <code>packages</code>. Velocex does not reproduce keyboard, focus, screen-reader or interaction semantics. Keep those responsibilities in React Aria.</p>`},
  {id:'motion-engines',section:'Integrations',title:'External motion engines',summary:'Write explicit driver bridges for Motion, GSAP, React Spring or custom engines.',terms:['motion','framer motion','gsap','react spring'],html:`<p>External engines have different animation models and lifecycle contracts. Velocex does not claim that one generic function signature can represent them all.</p><pre><code>const motion = MotionAdapter();
motion.register('custom', myMotionDriver);
const customController = motion.useDriver('custom');</code></pre><p>Use <code>createMotionDriver(name, animate, animateKeyframes?)</code> when the external engine exposes a compatible imperative lifecycle. The optional keyframe callback should be provided only if that engine truly executes supplied frames. React component-oriented libraries such as Motion and React Spring need driver-specific bridges that respect their own render and hook models.</p><p><strong>Compatibility status:</strong> this release supplies the generic driver contract and native Web Animations driver. Dedicated official drivers for Motion, Framer Motion, GSAP and React Spring are not included or certified in this release.</p>`},
  {id:'api',section:'Reference',title:'API reference',summary:'Public API surface grouped by package entry point.',terms:['api','reference','exports','typescript'],html:`<h2>Root exports</h2><p>The root package exposes the convenience namespace and selected named APIs. The <a href="./docs/API-SYMBOLS.md" target="_blank" rel="noreferrer">generated declaration index</a> lists every exported declaration record with their declaration modules and signature starts. Specialised entry points provide focused imports.</p><table><thead><tr><th>Import</th><th>Purpose</th></tr></thead><tbody><tr><td><code>velocex</code></td><td>Core namespace and top-level utilities</td></tr><tr><td><code>velocex/core</code></td><td>Signals, computed values, constraints, schemas and tables</td></tr><tr><td><code>velocex/math</code></td><td>Scalar mathematics</td></tr><tr><td><code>velocex/nd</code></td><td>Dense/sparse vectors, matrices and integration</td></tr><tr><td><code>velocex/physics</code></td><td>Springs, forces, bodies and velocity</td></tr><tr><td><code>velocex/motion</code></td><td>Motion controller, sequences, timelines and variations</td></tr><tr><td><code>velocex/adapters</code></td><td>Adapter registry, descriptors and bridges</td></tr><tr><td><code>velocex/react</code></td><td>Optional React hooks (requires React)</td></tr><tr><td><code>velocex/react-dom</code></td><td>React DOM namespace bridge</td></tr><tr><td><code>velocex/react-aria</code></td><td>React Aria namespace bridge</td></tr><tr><td><code>velocex/motion-driver</code></td><td>External motion driver contract helpers</td></tr><tr><td><code>velocex/performance</code></td><td>Scheduling, measurement and memoization</td></tr><tr><td><code>velocex/devtools</code></td><td>Diagnostics, inspector and profiling</td></tr></tbody></table><h2>Core signatures</h2><pre><code>velo&lt;T&gt;(initial: T): Signal&lt;T&gt;
signal&lt;T&gt;(initial: T): Signal&lt;T&gt;
computed&lt;T&gt;(getter: () =&gt; T, dependencies: ReadonlySignal&lt;unknown&gt;[]): ComputedSignal&lt;T&gt;
vec.nd(dimensions: number, fill?: number): NDVector
vec.sparse(options: SparseVectorOptions): SparseNDVector
MotionAdapter(options?: MotionConfig, driver?: MotionDriver): MotionController
DOMAdapter(input?: DOMAdapterInput): DOMBridge
AriaAdapter(input?: AriaAdapterInput): AriaBridge</code></pre><p>See the package declaration files for the complete signatures of every exported symbol. API documentation is kept aligned with the shipped distribution.</p>`},
  {id:'cli',section:'Reference',title:'CLI reference',summary:'Commands that create projects, configure integrations and run package checks.',terms:['cli','command line','doctor','init','build'],html:`<pre><code>velocex init [directory]
velocex add react
velocex add react-aria
velocex add motion --driver gsap
velocex inspect
velocex doctor
velocex build
velocex test</code></pre><p><code>add</code> updates the current project's package metadata and writes <code>velocex.config.json</code>. It runs npm install unless <code>--no-install</code> is supplied. The motion driver choice is explicit.</p>`},
  {id:'compatibility',section:'Reference',title:'Compatibility matrix',summary:'What is implemented, optional and still requires an external package test.',terms:['compatibility','version','matrix'],html:`<table><thead><tr><th>Integration</th><th>Included functionality</th><th>Status</th></tr></thead><tbody><tr><td>React namespace</td><td>API detection, direct namespace access, signal subscription bridge</td><td>Namespace contract tested with fixtures; real React versions not certified here</td></tr><tr><td>React DOM</td><td>Separate client/server/static namespace detection, observers, animation target lifecycle</td><td>Fixture-tested; browser observer tests pending</td></tr><tr><td>React Aria</td><td>Component/hook/package namespace bridge</td><td>Fixture-tested; package version matrix pending</td></tr><tr><td>Native WAAPI</td><td>Native driver contract and reduced-motion policy</td><td>Unit-tested; browser matrix pending</td></tr><tr><td>Motion / Framer Motion</td><td>Generic bridge contract only</td><td>No dedicated driver in this release</td></tr><tr><td>GSAP</td><td>Generic bridge contract only</td><td>No dedicated driver in this release</td></tr><tr><td>React Spring</td><td>Generic bridge contract only</td><td>No dedicated driver in this release</td></tr></tbody></table>`},
  {id:'architecture',section:'Development',title:'Architecture',summary:'Canonical implementations, optional bridges and explicit resource ownership.',terms:['architecture','modules','design'],html:`<p>Each public implementation lives in one source module. Root and specialised entry points re-export those canonical symbols rather than maintaining copies.</p><ul><li><code>src/core</code> owns reactive state and constraints.</li><li><code>src/nd</code> owns numerical vector and matrix operations.</li><li><code>src/physics</code> owns spring and physical calculations.</li><li><code>src/motion</code> owns orchestration and controller lifecycle.</li><li><code>src/adapters</code> owns generic namespace bridges and registries.</li><li><code>src/react</code>, <code>src/react-dom</code> and <code>src/react-aria</code> own opt-in integrations.</li></ul><p>The core is dependency-free at runtime. Peer integrations are optional and are not imported by the root entry point.</p>`},
  {id:'testing',section:'Development',title:'Testing',summary:'Build, typecheck, ESM/CJS resolution, integration fixtures and package validation.',terms:['testing','qa','build','typecheck'],html:`<pre><code>npm run build
npm run typecheck
npm test
npm run check
npm pack --dry-run</code></pre><p>The project tests deterministic core behaviour and adapter contracts with fixtures. Real external package and browser certification must be run against the exact versions in the target application.</p>`},
  {id:'roadmap',section:'Development',title:'Roadmap',summary:'The next quality gates for browser and ecosystem compatibility.',terms:['roadmap','future','planned'],html:`<ol><li>Browser-level React and React DOM lifecycle tests across supported React versions.</li><li>React Aria compatibility fixtures and keyboard/focus accessibility audits.</li><li>Driver-specific optional packages for Motion, GSAP and React Spring, each with its own contract and tests.</li><li>More extensive docs playground controls and animation inspector telemetry.</li><li>Performance baselines from reproducible browser runs rather than fabricated numbers.</li></ol><p>Planned work is not described as implemented until its code, declarations, tests and compatibility notes ship together.</p>`},
  {id:'examples',section:'Examples',title:'Runnable examples',summary:'Copyable patterns for reactive state, motion, adapters, and numerical data.',terms:['examples','copy','signal','adapter','motion'],html:`<h2>Reactive state</h2><pre><code>import { signal, computed } from 'velocex/core';
const quantity = signal(2);
const total = computed(() =&gt; quantity.value * 12, [quantity]);
console.log(total.value);
total.dispose();
quantity.dispose();</code></pre><h2>Motion and cleanup</h2><pre><code>import { MotionAdapter } from 'velocex/motion';
const controller = MotionAdapter({ duration: 220 });
const handle = controller.animate(element, { opacity: 1 });
await handle.finished;
controller.dispose();</code></pre><p>Runnable TypeScript examples are in the website <code>examples/</code> directory and are typechecked against the real package dependency.</p>`},
  {id:'about',section:'About',title:'About Velocex',summary:'A framework-independent coordination layer for the tools you already use.',terms:['about','original','framework-independent'],html:`<p>Velocex coordinates state, numerical data, motion intent, and adapter lifecycles. It is designed to coexist with existing renderers and specialist libraries.</p><ul><li>Zero core runtime dependencies.</li><li>Optional React hooks; React remains application-owned.</li><li>Capability-aware adapters around supplied package namespaces.</li><li>Explicit resource disposal and reduced-motion behavior.</li></ul><p>Velocex does not reimplement React, React DOM, React Aria, or third-party animation engines.</p>`},
  {id:'playground',section:'Examples',title:'Playground',summary:'Try predefined examples powered by the installed Velocex package.',terms:['playground','live','signals','motion'],html:`<p>Use the controls below to exercise Velocex state, numerical operations, DOM observation, and native motion. These predefined examples run against the installed package; arbitrary JavaScript is not evaluated.</p>`},
  {id:'versions',section:'Development',title:'Versions',summary:'Release history and compatibility notes for Velocex.',terms:['versions','release','0.1.0','compatibility'],html:`<h2>0.1.0</h2><p>The initial public package version defines the framework-independent core, typed package entry points, optional integration adapters, a CLI, and TypeScript declarations for ESM and CommonJS consumers.</p><p>The npm package has not been published yet. The <code>npm install velocex</code> command will become available after the owner completes the release checklist and publishes this version.</p><h2>Compatibility policy</h2><p>Optional framework and animation integrations remain application-owned. Compatibility claims are limited to versions covered by automated tests and are documented with each release.</p>`}
];

const apiPage=pages.find(page=>page.id==='api');
if(!apiPage)throw new Error('API reference page is missing');
const rows=apiModules.map(module=>`<tr><td><code>${module.path}</code></td><td>${module.description}</td></tr>`).join('');
apiPage.html=apiPage.html.replace(/<tbody>[\s\S]*?<\/tbody>/u,`<tbody>${rows}</tbody>`);
apiPage.html=apiPage.html.replaceAll('href="./docs/API-SYMBOLS.md"','href="/docs/API-SYMBOLS.md"');
