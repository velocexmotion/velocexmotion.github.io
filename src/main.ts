import vc, { signal, computed, vec, MotionAdapter, DOMAdapter, createMotionDriver, type MotionController } from 'velocex';
import { spring, velocityTracker } from 'velocex/physics';
import './styles/main.css';
import { navigation, pages, routeAtPath, routeForPageId, type DocPage, type SiteRoute } from './content/index.js';
import { apiModules, apiSymbols } from './api-index.js';
import { mountPrimaryNavigation } from './layouts/site-layout.js';
import { renderApiReference } from './pages/api.js';
import { renderPlaygroundPage } from './pages/playground.js';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('Velocex documentation root element #app was not found');
const count = signal(3);
const doubled = computed(() => count.value * 2, [count]);
const position = vec.from([1, 2, 3]);
const sparseExample = vec.sparse({ dimensions: 1_000_000_000, entries: [[12, 4], [999_999_999, -2]] });
const springExample = spring({ stiffness: 180, damping: 22 });
const velocityExample = velocityTracker();
const domAdapter = DOMAdapter();
const motionRegistry: MotionController = MotionAdapter({ duration: 360, easing: 'ease-out', reducedMotion: 'respect' });
motionRegistry.register('instant', createMotionDriver('instant', (target, state) => { const element=typeof target==='string'?document.querySelector<HTMLElement>(target):target; if(!(element instanceof HTMLElement))throw new TypeError('Instant driver needs an HTMLElement target'); Object.assign(element.style,state); return { finished: Promise.resolve() }; }));
let motion: MotionController = motionRegistry;
let resizeStop: (() => void) | undefined;
let activeSequence: ReturnType<MotionController['sequence']> | undefined;
let searchResults: DocPage[] = [];
let searchIndex = -1;

const CODE_KEYWORDS = new Set(['import','from','const','let','var','function','return','await','async','new','export','type','interface','class','if','else','throw','try','catch']);
const esc = (value: string): string => value.replace(/[&<>"']/gu, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char] ?? char));
const pageFor = (id: string): DocPage | undefined => pages.find(page => page.id === id);
const currentRoute = (): SiteRoute | undefined => routeAtPath(location.pathname);
const currentId = (): string => location.hash.startsWith('#docs/')
  ? location.hash.slice(6)
  : location.hash === '#home' ? 'home' : currentRoute()?.pageId ?? 'home';
const link = (id: string, label: string): string => `<a href="${routeForPageId(id)?.path ?? `#docs/${id}`}"${currentId()===id?' aria-current="page"':''}>${label}</a>`;

function shell(): string {
  const nav = navigation.map(group => `<section class="nav-group"><h2>${group.title}</h2><ul>${group.items.map(id => {const page=pageFor(id);return page?`<li>${link(id,esc(page.title))}</li>`:'';}).join('')}</ul></section>`).join('');
  return `<header class="topbar"><a class="brand" href="#home" aria-label="Velocex home"><span class="brand-mark">V</span><span>velocex</span><span class="version">0.1.0</span></a><div class="top-actions"><button class="icon-button mobile-menu" id="menu-toggle" aria-expanded="false" aria-controls="sidebar" aria-label="Open navigation">☰</button><button class="search-trigger" id="search-trigger" aria-label="Search documentation"><span>Search docs…</span><kbd>⌘ K</kbd></button><button class="icon-button" id="theme-toggle" aria-label="Switch colour theme">◐</button><a class="top-link" href="https://www.npmjs.com/package/velocex" target="_blank" rel="noreferrer">npm ↗</a></div></header><div class="layout"><aside class="sidebar" id="sidebar" aria-label="Documentation navigation"><div class="sidebar-label">DOCUMENTATION</div>${nav}<div class="sidebar-bottom"><span class="status-dot"></span> Version 0.1.0</div></aside><main id="main" tabindex="-1"><div id="page-content"></div><footer class="footer"><span>Velocex · Build motion. Compose interactions. Connect ecosystems.</span><a href="https://www.npmjs.com/package/velocex">npm package ↗</a></footer></main></div><div class="search-overlay" id="search-overlay" hidden><div class="search-panel" role="dialog" aria-modal="true" aria-label="Search documentation"><div class="search-field"><span>⌕</span><input id="doc-search" type="search" placeholder="Search APIs, guides and examples…" autocomplete="off"/><kbd>ESC</kbd></div><div id="search-results" class="search-results"><p class="muted">Start typing to search the documentation.</p></div></div></div>`;
}
const playgroundExamples:Record<string,string>={
  reactive:`import { signal, computed } from 'velocex';
const count = signal(3);
const doubled = computed(() => count.value * 2, [count]);
count.value += 1;
console.log(doubled.value);`,
  vectors:`import { vec } from 'velocex';
const point = vec.from([1, 2, 3]);
const shifted = point.add(vec.from([2, 0, -1]));
console.log(shifted.magnitude());`,
  motion:`import { MotionAdapter } from 'velocex';
const motion = MotionAdapter({ duration: 240 });
const handle = motion.animate(element, { opacity: 1 });
await handle.finished;
motion.dispose();`
};
function homePage(): string {
  const repositoryUrl=document.querySelector<HTMLMetaElement>('meta[name=github-repository]')?.content??'';
  const repositoryLink=repositoryUrl?`<a class="secondary-button" href="${esc(repositoryUrl)}" target="_blank" rel="noreferrer">GitHub repository ↗</a>`:`<span class="muted repo-pending">GitHub repository link appears after owner configuration</span>`;
  return `<section class="hero home-hero"><div class="hero-content"><div class="eyebrow"><span class="pulse"></span> A modular TypeScript toolkit <span class="eyebrow-sep">·</span> v0.1.0</div><h1>Keep your stack.<br/><span>Connect the moving parts.</span></h1><p class="hero-copy">Coordinate reactive state, numerical data and motion with the libraries your application already uses. Velocex adds the connective layer — not another renderer or animation engine.</p><div class="hero-actions"><a class="primary-button" href="#docs/install">Get started <span>→</span></a><a class="secondary-button" href="/api/modules/">Explore the API</a>${repositoryLink}</div><a class="install-line hero-install-link" href="#docs/install"><span>Installation options</span><strong>npm · source <span aria-hidden="true">→</span></strong></a><div class="hero-meta"><span>Zero core runtime dependencies</span><span>ESM · CommonJS · TypeScript</span><span>Bring your own integrations</span></div></div><aside class="hero-visual" aria-label="How Velocex connects state, calculation and motion"><div class="hero-visual-head"><span>VELOCEX FLOW</span><span><i></i> FRAMEWORK-FREE</span></div><div class="flow-step"><span class="flow-index">01</span><div><small>REACTIVE INPUT</small><code>signal(${count.value})</code></div><span class="flow-tag">STATE</span></div><div class="flow-connector"><span></span><small>explicit dependency</small></div><div class="flow-step flow-core"><span class="flow-index">02</span><div><small>COMPUTE & COORDINATE</small><code>computed(() =&gt; count * 2)</code></div><strong>${doubled.value}</strong></div><div class="flow-connector"><span></span><small>your app owns rendering</small></div><div class="flow-step"><span class="flow-index">03</span><div><small>CONNECT YOUR TOOLS</small><code>motion · UI · physics</code></div><span class="flow-tag">ADAPTERS</span></div><div class="hero-visual-foot"><span>ONE SMALL CORE</span><span>YOUR STACK STAYS YOURS</span></div></aside></section><section class="section-grid"><div><div class="section-kicker">THE COORDINATION LAYER</div><h2>Keep your stack.<br/>Connect the moving parts.</h2><p class="muted">Frameworks render. Accessibility libraries define interaction semantics. Animation engines animate. Velocex coordinates the state, data and lifecycle between them.</p></div><div class="stack-visual"><div class="stack-row"><span class="stack-node node-react">React / UI</span><span class="stack-arrow">↕</span><span class="stack-node node-motion">Motion engines</span></div><div class="stack-core"><img class="brand-icon" src="/favicon.svg" width="38" height="38" alt=""><div><strong>Velocex</strong><small>coordination · state · motion</small></div><span class="core-chip">CORE</span></div><div class="stack-row"><span class="stack-node node-aria">Accessible semantics</span><span class="stack-arrow">↕</span><span class="stack-node node-math">Math & physics</span></div></div></section><section class="feature-section"><div class="section-kicker">BUILT TO COMPOSE</div><div class="feature-grid"><article><span class="feature-icon">◉</span><h3>Reactive state</h3><p>Explicit signals and computed values with predictable subscriptions and disposal.</p><a href="#docs/reactive">Explore state →</a></article><article><span class="feature-icon">⌘</span><h3>Numerical systems</h3><p>Dense and sparse vectors, matrix operations, integration and practical physics helpers.</p><a href="#docs/vectors">Explore vectors →</a></article><article><span class="feature-icon">↗</span><h3>Motion orchestration</h3><p>Controllers, variations, sequences and explicit animation driver contracts.</p><a href="#docs/motion">Explore motion →</a></article><article><span class="feature-icon">◇</span><h3>Adapter ecosystem</h3><p>Capability-aware bridges that preserve the behaviour of the packages you provide.</p><a href="#docs/adapters">Explore adapters →</a></article></div></section><section class="demo-section"><div class="section-kicker">TRY THE ACTUAL PACKAGE</div><h2>A small live playground.</h2><p class="muted">These controls call the installed Velocex package — not a mock implementation.</p>${playground()}</section><section class="driver-section"><div><div class="section-kicker">INTEROPERABILITY BY DESIGN</div><h2>Your engine.<br/>Your rendering model.</h2><p class="muted">Velocex includes a native Web Animations driver and a typed bridge contract. Other engines are supplied by your application and need explicit, tested adapters.</p><a class="text-link" href="#docs/motion-engines">Read integration guidance →</a></div><div class="engine-list"><div><span class="engine-mark native">WA</span><span><strong>Web Animations API</strong><small>Native driver included</small></span><b class="included">Included</b></div><div><span class="engine-mark">M</span><span><strong>Motion / Framer Motion</strong><small>External bridge required</small></span><b>Bring your own</b></div><div><span class="engine-mark">GS</span><span><strong>GSAP</strong><small>External bridge required</small></span><b>Bring your own</b></div><div><span class="engine-mark">RS</span><span><strong>React Spring</strong><small>External bridge required</small></span><b>Bring your own</b></div></div></section><section class="closing-cta"><div><div class="section-kicker">START WITH THE CORE</div><h2>Useful coordination.<br/>No framework takeover.</h2><p>Install Velocex, choose the modules you need and keep the rest of your stack intact.</p></div><a class="primary-button" href="#docs/quickstart">Read the quick start →</a></section>`;
}
function playground(): string {
  return `<div class="playground"><div class="playground-head"><div><span class="live-dot"></span><strong>Live package playground</strong></div><span class="demo-label">LIVE · VELOCEX 0.1.0</span></div><div class="playground-body"><div class="demo-panel"><div class="panel-label">SIGNAL COUNTER</div><div class="counter-row"><button id="counter-minus" class="counter-button" aria-label="Decrease count">−</button><output id="counter-value">${count.value}</output><button id="counter-plus" class="counter-button" aria-label="Increase count">+</button></div><p class="computed-line">computed value <strong id="computed-value">${doubled.value}</strong></p><button class="small-button" id="counter-reset">Reset counter</button></div><div class="demo-panel vector-panel"><div class="panel-label">3D VECTOR</div><div class="vector-coords"><span>x <b>${position.get(0)}</b></span><span>y <b>${position.get(1)}</b></span><span>z <b>${position.get(2)}</b></span></div><div class="vector-result">magnitude <strong>${position.magnitude().toFixed(3)}</strong></div><p class="tiny-note">Computed with <code>vec.from()</code> and <code>.magnitude()</code>.</p></div><div class="demo-panel sparse-panel"><div class="panel-label">SPARSE VECTOR</div><div class="sparse-number">${sparseExample.dimensions.toLocaleString('en-GB')}</div><div class="vector-result">dimensions · <strong>${sparseExample.nonZeroCount} stored values</strong></div><p class="tiny-note">dot(v, v) = ${sparseExample.dot(sparseExample)}. No dense allocation.</p></div></div><div class="playground-code"><div class="code-toolbar"><label for="example-select">Example <select id="example-select"><option value="reactive">Reactive state</option><option value="vectors">Vector math</option><option value="motion">Motion controller</option></select></label><span>TypeScript</span></div><pre><code id="playground-source">${esc(playgroundExamples.reactive ?? '')}</code></pre><button class="copy-button" id="playground-copy" data-copy="" aria-label="Copy selected example">Copy code</button></div><div class="motion-demo"><div><strong>Motion driver playground</strong><small>Native WAAPI or a custom instant driver bridge</small><output id="motion-status">Driver: ${esc(motion.driver.name)} · ready</output></div><div class="demo-button-row"><label class="driver-select-label" for="driver-select">Driver <select id="driver-select"><option value="native">Native WAAPI</option><option value="instant">Instant custom</option></select></label><button id="motion-demo-button" class="motion-demo-button">Animate me ↗</button><button id="sequence-demo-button" class="small-button">Play sequence</button></div></div><div class="physics-demo"><div><strong>Spring physics</strong><small>Spring controller stepped at 60 Hz</small></div><div class="spring-track"><span id="spring-dot"></span></div><button id="spring-demo-button" class="small-button">Spring to target</button><output id="spring-value">0.000</output></div><div class="observe-demo"><div><strong>DOM resize observation</strong><small>Resize the window to see the observed width update</small></div><div id="observe-target" class="observe-target">ResizeObserver is idle</div><button id="observe-demo" class="small-button">Observe element</button></div><div class="velocity-demo"><div><strong>Velocity tracker</strong><small>Move your pointer across the track</small></div><div id="velocity-track" class="velocity-track" role="img" aria-label="Pointer movement velocity demonstration"><span>Move pointer here</span></div><output id="velocity-value">0.0 px/s</output></div></div>`;
}
function renderDoc(page: DocPage): string {
  return `<article class="doc-page"><div class="breadcrumbs"><a href="#home">Docs</a><span>/</span><span>${esc(page.section)}</span></div><div class="doc-kicker">${esc(page.section)}</div><h1>${esc(page.title)}</h1><p class="doc-lead">${esc(page.summary)}</p><div class="doc-body">${page.html}</div><div class="doc-pagination"><span>${page.id==='intro'?'Start here':'Velocex documentation'}</span><a href="#docs/${nextPage(page.id)}">Next topic →</a></div></article>`;
}
function nextPage(id:string):string {const i=pages.findIndex(p=>p.id===id);return pages[(i+1)%pages.length]?.id??'intro';}
function render(): void {
  activeSequence?.cancel('Documentation route changed');
  activeSequence=undefined;
  motion.cancel();
  resizeStop?.();
  resizeStop=undefined;
  const id=currentId(); const route=currentRoute(); const content=document.querySelector<HTMLDivElement>('#page-content'); if(!content)return;
  const page=pageFor(id)??pages[0]!;
  if(id==='home')content.innerHTML=homePage()
    .replaceAll('bundled Velocex 0.1.0 distribution','installed Velocex package')
    .replaceAll('<span class="brand-mark">V</span>','<img class="brand-icon" src="/favicon.svg" width="38" height="38" alt="">');
  else if(id==='playground')content.innerHTML=renderPlaygroundPage(playground());
  else if(route?.view)content.innerHTML=renderDoc({...page,section:'API',title:route.title,summary:route.summary,html:renderApiReference(route.view,apiModules,apiSymbols)});
  else content.innerHTML=renderDoc({...page,title:route?.title??page.title,summary:route?.summary??page.summary});
  content.innerHTML=content.innerHTML.replaceAll('href="#home"','href="/"');
  enhanceCodeBlocks();
  const driverSelect=document.querySelector<HTMLSelectElement>('#driver-select');if(driverSelect)driverSelect.value=motion.driver.name;
  const exampleSelect=document.querySelector<HTMLSelectElement>('#example-select');if(exampleSelect){exampleSelect.value='reactive';const source=document.querySelector<HTMLElement>('#playground-source');const copy=document.querySelector<HTMLButtonElement>('#playground-copy');if(source)highlightCodeElement(source);if(copy)copy.dataset.copy=playgroundExamples.reactive;}
  document.querySelectorAll('.sidebar a, .primary-nav a').forEach(a=>{if(a.getAttribute('href')===route?.path||a.getAttribute('href')===`#docs/${id}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  document.querySelector('#sidebar')?.classList.remove('open');
  bindPageControls();
  document.querySelector('#main')?.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
function bindPageControls():void {
  const plus=document.querySelector('#counter-plus'); plus?.addEventListener('click',()=>{count.value+=1;updateCounter();});
  document.querySelector('#counter-minus')?.addEventListener('click',()=>{count.value-=1;updateCounter();});
  document.querySelector('#counter-reset')?.addEventListener('click',()=>{count.value=3;updateCounter();});
  const target=document.querySelector<HTMLElement>('#motion-demo-button'); target?.addEventListener('click',async()=>{if(!target)return;try{const status=document.querySelector<HTMLOutputElement>('#motion-status');if(status)status.value=`Driver: ${motion.driver.name} · animating`;const handle=motion.animate(target,{transform:'translateY(-5px) scale(1.04)',backgroundColor:'#1b8f80'});await handle.finished;const settle=motion.animate(target,{transform:'translateY(0) scale(1)',backgroundColor:'#18243b'},{duration:220});await settle.finished;if(status)status.value=`Driver: ${motion.driver.name} · complete`;}catch(error){if(error instanceof Error&&error.name!=='AbortError')showToast(error.message);}});
  const sequenceTarget=document.querySelector<HTMLButtonElement>('#sequence-demo-button'); sequenceTarget?.addEventListener('click',async()=>{if(!target||!sequenceTarget)return;try{activeSequence=motion.sequence().animate(target,{transform:'translateY(-7px) scale(1.06)'}).wait(160).animate(target,{transform:'translateY(0) scale(1)'});sequenceTarget.disabled=true;const status=document.querySelector<HTMLOutputElement>('#motion-status');if(status)status.value=`Driver: ${motion.driver.name} · sequence running`;await activeSequence.play();if(status)status.value=`Driver: ${motion.driver.name} · sequence complete`;}catch(error){if(error instanceof Error&&error.name!=='AbortError')showToast(error.message);}finally{activeSequence=undefined;sequenceTarget.disabled=false;}});
  const springButton=document.querySelector<HTMLButtonElement>('#spring-demo-button'); springButton?.addEventListener('click',()=>{const dot=document.querySelector<HTMLElement>('#spring-dot');const value=document.querySelector<HTMLOutputElement>('#spring-value');if(!dot||!value)return;springExample.reset(0);springExample.setTarget(1);let last=0;const tick=(time:number)=>{const dt=last===0?1/60:Math.min(.05,(time-last)/1000);last=time;const state=springExample.step(dt);dot.style.transform=`translateX(${state.position*140}px)`;value.value=state.position.toFixed(3);if(!state.done)requestAnimationFrame(tick);};if(matchMedia('(prefers-reduced-motion: reduce)').matches){springExample.reset(1);dot.style.transform='translateX(140px)';value.value='1.000';}else requestAnimationFrame(tick);});
  const observeButton=document.querySelector<HTMLButtonElement>('#observe-demo'); observeButton?.addEventListener('click',()=>{const el=document.querySelector<HTMLElement>('#observe-target');if(!el)return;if(resizeStop){resizeStop();resizeStop=undefined;observeButton.textContent='Observe element';el.textContent='ResizeObserver is idle';return;}try{const observation=domAdapter.observe(el,entry=>{el.textContent=`Observed width: ${Math.round(entry.contentRect.width)}px`;});resizeStop=()=>observation.disconnect();observeButton.textContent='Stop observing';}catch(error){showToast(error instanceof Error?error.message:String(error));}});
  const velocityTrack=document.querySelector<HTMLElement>('#velocity-track');velocityTrack?.addEventListener('pointermove',event=>{const now=performance.now();const previous=Number(velocityTrack.dataset.time??now);const x=(event as PointerEvent).clientX;const dt=Math.max(1,now-previous);const speed=velocityExample.update(x,dt);velocityTrack.dataset.time=String(now);const output=document.querySelector<HTMLOutputElement>('#velocity-value');if(output)output.value=`${speed.toFixed(1)} px/s`;});
  document.querySelector<HTMLSelectElement>('#driver-select')?.addEventListener('change',event=>{const selected=(event.target as HTMLSelectElement).value;try{const previous=motion;if(selected==='native')motion=motionRegistry;else motion=motionRegistry.useDriver(selected);if(previous!==motionRegistry&&previous!==motion)previous.dispose();const status=document.querySelector<HTMLOutputElement>('#motion-status');if(status)status.value=`Driver: ${motion.driver.name} · ready`;}catch(error){showToast(error instanceof Error?error.message:String(error));}});
  document.querySelector<HTMLSelectElement>('#example-select')?.addEventListener('change',event=>{const selected=(event.target as HTMLSelectElement).value;const source=playgroundExamples[selected];const code=document.querySelector<HTMLElement>('#playground-source');const copy=document.querySelector<HTMLButtonElement>('#playground-copy');if(!source||!code||!copy)return;code.textContent=source;copy.dataset.copy=source;highlightCodeElement(code);});
  document.querySelector<HTMLInputElement>('#api-filter')?.addEventListener('input',event=>{const query=(event.target as HTMLInputElement).value.trim().toLowerCase();document.querySelectorAll<HTMLTableRowElement>('.api-table tbody tr').forEach(row=>{row.hidden=!row.textContent?.toLowerCase().includes(query);});});
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(button=>button.addEventListener('click',()=>copyText(button.dataset.copy??'',button)));
}

function enhanceCodeBlocks():void {
  document.querySelectorAll<HTMLElement>('#page-content pre code').forEach(code=>{
    highlightCodeElement(code);
  });
  document.querySelectorAll<HTMLPreElement>('#page-content pre').forEach(pre=>{if(pre.closest('.playground-code')||pre.querySelector('.code-copy'))return;const code=pre.querySelector('code');if(!code)return;const button=document.createElement('button');button.className='code-copy';button.type='button';button.textContent='Copy';button.dataset.copy=code.textContent??'';button.setAttribute('aria-label','Copy code example');pre.append(button);});
}
function highlightCodeElement(code:HTMLElement):void {
    const source=code.textContent??'';
    const token=/\/\/[^\n]*|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b[A-Za-z_$][\w$]*\b|\b\d+(?:\.\d+)?\b/gu;
    let html='';let last=0;
    for(const match of source.matchAll(token)){const index=match.index??0;html+=escapeCode(source.slice(last,index));const value=match[0];let kind='';if(value.startsWith('//'))kind='comment';else if(value.startsWith('\"')||value.startsWith("'")||value.startsWith('`'))kind='string';else if(CODE_KEYWORDS.has(value))kind='keyword';else if(/^\d/u.test(value))kind='number';html+=kind?`<span class="tok-${kind}">${escapeCode(value)}</span>`:escapeCode(value);last=index+value.length;}
    html+=escapeCode(source.slice(last));code.innerHTML=html;
}
function escapeCode(value:string):string{return value.replace(/[&<>"]/gu,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]??char));}

function updateCounter():void {const a=document.querySelector('#counter-value');const b=document.querySelector('#computed-value');if(a)a.textContent=String(count.value);if(b)b.textContent=String(doubled.value);}
async function copyText(value:string,button?:HTMLButtonElement):Promise<void>{try{await navigator.clipboard.writeText(value);if(button){const old=button.textContent;button.textContent='Copied';setTimeout(()=>button.textContent=old??'Copy',1200);}else showToast('Copied to clipboard.');}catch{showToast('Clipboard access is unavailable. Select and copy the code instead.');}}
function showToast(message:string):void{let toast=document.querySelector<HTMLDivElement>('.toast');if(!toast){toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');document.body.append(toast);}toast.textContent=message;toast.classList.add('visible');window.setTimeout(()=>toast?.classList.remove('visible'),2200);}
function openSearch():void{const overlay=document.querySelector<HTMLDivElement>('#search-overlay');if(!overlay)return;overlay.hidden=false;const input=document.querySelector<HTMLInputElement>('#doc-search');input?.focus();}
function closeSearch():void{const overlay=document.querySelector<HTMLDivElement>('#search-overlay');if(overlay)overlay.hidden=true;searchResults=[];searchIndex=-1;}
function search(query:string):void{const result=document.querySelector<HTMLDivElement>('#search-results');if(!result)return;const q=query.trim().toLowerCase();searchResults=q?pages.filter(p=>[p.title,p.section,p.summary,...p.terms,...(p.id==='api'?apiSymbols.flatMap(item=>[item.name,item.path]):[])].join(' ').toLowerCase().includes(q)).slice(0,9):[];searchIndex=-1;result.innerHTML=searchResults.length?searchResults.map((p,i)=>`<a class="search-result" href="#docs/${p.id}" data-index="${i}"><span>${esc(p.section)}</span><strong>${esc(p.title)}</strong><small>${esc(p.summary)}</small></a>`).join(''):'<p class="muted">No matching documentation found.</p>';}
function bindGlobal():void{
  document.querySelector('#theme-toggle')?.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=next;localStorage.setItem('velocex-theme',next);});
  document.querySelector('#menu-toggle')?.addEventListener('click',()=>{const side=document.querySelector('#sidebar');const open=side?.classList.toggle('open')??false;document.querySelector('#menu-toggle')?.setAttribute('aria-expanded',String(open));});
  document.querySelector('#search-trigger')?.addEventListener('click',openSearch);
  document.querySelector('#search-overlay')?.addEventListener('click',event=>{if(event.target===event.currentTarget)closeSearch();});
  document.querySelector('#doc-search')?.addEventListener('input',event=>search((event.target as HTMLInputElement).value));
  document.querySelector('#doc-search')?.addEventListener('keydown',event=>{const e=event as KeyboardEvent;if(e.key==='ArrowDown'){e.preventDefault();searchIndex=Math.min(searchIndex+1,searchResults.length-1);}else if(e.key==='ArrowUp'){e.preventDefault();searchIndex=Math.max(0,searchIndex-1);}else if(e.key==='Enter'&&searchResults[searchIndex]){location.hash=`#docs/${searchResults[searchIndex]!.id}`;closeSearch();}else if(e.key==='Escape')closeSearch();document.querySelectorAll('.search-result').forEach((el,i)=>el.classList.toggle('selected',i===searchIndex));});
  window.addEventListener('keydown',event=>{if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();openSearch();}if(event.key==='Escape')closeSearch();});
  window.addEventListener('hashchange',render);
  window.addEventListener('popstate',render);
}

const savedTheme=localStorage.getItem('velocex-theme');document.documentElement.dataset.theme=savedTheme==='light'?'light':'dark';
const brandIcon='<img class="brand-icon" src="/favicon.svg" width="32" height="32" alt="">';
app.innerHTML=shell().replaceAll('<span class="brand-mark">V</span>',brandIcon).replaceAll('href="#home"','href="/"');
const navigationBackdrop=document.createElement('button');
navigationBackdrop.className='sidebar-backdrop';
navigationBackdrop.type='button';
navigationBackdrop.hidden=true;
navigationBackdrop.setAttribute('aria-label','Close documentation navigation');
app.querySelector('#sidebar')?.before(navigationBackdrop);
mountPrimaryNavigation(app);
const packageRepositoryUrl=document.querySelector<HTMLMetaElement>('meta[name=package-repository]')?.content;
if(!packageRepositoryUrl)throw new Error('The package source URL is missing from the website metadata');
for(const packageLink of app.querySelectorAll<HTMLAnchorElement>('.top-link, .footer a')){
  packageLink.href=packageRepositoryUrl;
  packageLink.textContent='Package source ↗';
}
bindGlobal();render();
const mobileMenu=document.querySelector<HTMLButtonElement>('#menu-toggle');
const sidebar=document.querySelector<HTMLElement>('#sidebar');
function closeMobileNavigation(restoreFocus=true):void {
  const wasOpen=sidebar?.classList.contains('open')??false;
  sidebar?.classList.remove('open');
  navigationBackdrop.hidden=true;
  document.body.classList.remove('navigation-open');
  mobileMenu?.setAttribute('aria-expanded','false');
  mobileMenu?.setAttribute('aria-label','Open navigation');
  if(restoreFocus&&wasOpen)mobileMenu?.focus();
}
mobileMenu?.addEventListener('click',()=>{
  const open=sidebar?.classList.contains('open')??false;
  navigationBackdrop.hidden=!open;
  document.body.classList.toggle('navigation-open',open);
  mobileMenu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  if(open)sidebar?.querySelector<HTMLAnchorElement>('a')?.focus();
});
navigationBackdrop.addEventListener('click',()=>closeMobileNavigation());
sidebar?.addEventListener('click',event=>{
  if((event.target as HTMLElement).closest('a'))closeMobileNavigation(false);
});
window.addEventListener('keydown',event=>{if(event.key==='Escape')closeMobileNavigation();});
window.addEventListener('resize',()=>{if(window.innerWidth>720)closeMobileNavigation(false);});
window.addEventListener('hashchange',()=>closeMobileNavigation(false));
window.addEventListener('popstate',()=>closeMobileNavigation(false));
// Keep the demo's subscriptions explicit and release them when the page is unloaded.
const stopCount=count.subscribe(updateCounter);window.addEventListener('pagehide',()=>{stopCount();doubled.dispose();count.dispose();if(motion!==motionRegistry)motion.dispose();motionRegistry.dispose();domAdapter.dispose();resizeStop?.();activeSequence?.cancel('page hidden');},{once:true});
void vc;
