import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
const root=resolve('.'); const packageRoot=resolve(root,'node_modules/velocex'); const typesRoot=resolve(packageRoot,'dist/types');
async function walk(dir){const out=[];for(const item of await readdir(dir,{withFileTypes:true})){const path=join(dir,item.name);if(item.isDirectory())out.push(...await walk(path));else if(item.name.endsWith('.d.ts'))out.push(path);}return out;}
function declarationAt(source,start,kind){let braces=0,parens=0,brackets=0,quote='';let escaped=false;let opened=false;for(let i=start;i<source.length;i++){const ch=source[i];if(quote){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch===quote)quote='';continue;}if(ch==='"'||ch==="'"||ch==='`'){quote=ch;continue;}if(ch==='{'){braces++;opened=true;}else if(ch==='}')braces--;else if(ch==='(')parens++;else if(ch===')')parens--;else if(ch==='[')brackets++;else if(ch===']')brackets--;if(kind==='interface'||kind==='class'||kind==='enum'||kind==='namespace'){if(opened&&braces===0&&parens===0&&brackets===0)return source.slice(start,i+1).trim();}if(ch===';'&&braces===0&&parens===0&&brackets===0)return source.slice(start,i+1).trim();}return source.slice(start).trim();}
const pkg=JSON.parse(await readFile(resolve(packageRoot,'package.json'),'utf8'));
const descriptions={
  '.':'Curated root namespace and commonly used APIs.',
  './core':'Signals, computed values, stores, constraints, schemas, and tables.',
  './math':'Scalar mathematics.',
  './nd':'Dense and sparse vectors, matrices, and integration.',
  './physics':'Springs, forces, bodies, and velocity tracking.',
  './motion':'Motion controllers, keyframes, variations, sequences, and timelines.',
  './sequences':'Standalone asynchronous task sequences.',
  './variations':'Immutable named variation maps.',
  './adapters':'Typed adapters, registries, capability resolution, and bindings.',
  './react':'Optional React hooks; React remains application-owned.',
  './react-aria':'Bridges for React Aria namespaces supplied by the application.',
  './motion-driver':'Contracts for application-supplied motion drivers.',
  './interaction':'Framework-independent DOM interaction and accessibility helpers.',
  './ui':'Framework-independent UI state models.',
  './performance':'Scheduling, measurement, caching, and memoization.',
  './devtools':'Diagnostics, inspection, and profiling.',
  './strings':'String formatting and transformation utilities.',
  './collections':'Collection transformation utilities.',
  './events':'Event emitters and disposable listener helpers.',
  './geometry':'Geometry primitives and calculations.',
  './cli':'CLI library exports.',
  './react-dom':'React DOM namespace and lifecycle bridge.'
};
const apiModules=Object.keys(pkg.exports).map(path=>({
  path:path==='.'?'velocex':`velocex/${path.slice(2)}`,
  description:descriptions[path]??'Public Velocex module.'
}));
const visited=new Set();
async function resolveDeclaration(from,specifier){const raw=resolve(dirname(from),specifier);const candidates=[];if(raw.endsWith('.js'))candidates.push(raw.replace(/\.js$/u,'.d.ts'));else if(raw.endsWith('.cjs'))candidates.push(raw.replace(/\.cjs$/u,'.d.cts'));else{candidates.push(`${raw}.d.ts`,join(raw,'index.d.ts'));}for(const candidate of candidates){try{await readFile(candidate,'utf8');return candidate;}catch{}}return undefined;}
async function collect(file){if(visited.has(file))return;visited.add(file);const text=await readFile(file,'utf8');const specs=[...text.matchAll(/export\s+(?:type\s+)?\*\s+from\s+["']([^"']+)["']/gu),...text.matchAll(/export\s*(?:type\s*)?\{[^}]+\}\s*from\s+["']([^"']+)["']/gu)];for(const match of specs){if(!match[1].startsWith('.'))continue;const child=await resolveDeclaration(file,match[1]);if(child)await collect(child);}}
for(const entry of Object.values(pkg.exports)){const typePath=typeof entry==='string'?entry:(entry.types??entry.import?.types??entry.require?.types);if(typePath){const file=resolve(packageRoot,typePath);await collect(file);}}
const files=[...visited].sort();const symbols=[];
for(const file of files){const text=await readFile(file,'utf8');const rel=file.slice(typesRoot.length+1).replaceAll('\\','/');
  const patterns=[/export\s+declare\s+(function|const|class|enum|namespace)\s+([A-Za-z_$][\w$]*)/gu,/export\s+(interface|type)\s+([A-Za-z_$][\w$]*)/gu];
  for(const pattern of patterns){for(const match of text.matchAll(pattern)){const kind=match[1],name=match[2];symbols.push({name,kind,path:rel,signature:declarationAt(text,match.index,kind)});}}
  for(const match of text.matchAll(/^export\s*\{([^}]+)\}(?:\s*from\s*["'][^"']+["'])?\s*;?/gmu)){for(const part of match[1].split(',')){const clean=part.trim().replace(/^type\s+/u,'');if(!clean)continue;const [original,alias]=clean.split(/\s+as\s+/u);const name=(alias??original).trim();if(name&&name!=='default')symbols.push({name,kind:'re-export',path:rel,signature:match[0].trim()});}}
}
const unique=new Map();for(const item of symbols){const key=`${item.path}:${item.name}`;if(!unique.has(key))unique.set(key,item);}
const result=[...unique.values()].sort((a,b)=>a.path.localeCompare(b.path)||a.name.localeCompare(b.name));
const grouped=new Map();for(const item of result){const group=item.path.split('/')[0]??'root';if(!grouped.has(group))grouped.set(group,[]);grouped.get(group).push(item);}
let markdown=`# Generated Velocex ${pkg.version} API reference\n\n`;
markdown+=`Generated from the installed Velocex ${pkg.version} TypeScript declarations. This index documents exported declarations and aliases across the package modules. The package declaration files remain authoritative for complete parameter, generic, and return types.\n\n`;
markdown+=`**${result.length} declaration records** across ${files.length} declaration modules.\n\n`;
for(const [group,items] of grouped){markdown+=`## ${group}\n\n`;for(const item of items){markdown+=`### \`${item.name}\`\n\n- Kind: ${item.kind}\n- Declaration module: \`${item.path}\`\n\n\`\`\`ts\n${item.signature.replace(/```/gu,'\\`\\`\\`')}\n\`\`\`\n\n`;}}
await writeFile(resolve(root,'docs/API-SYMBOLS.md'),markdown);
await mkdir(resolve(root,'public/docs'),{recursive:true});
await writeFile(resolve(root,'public/docs/API-SYMBOLS.md'),markdown);
const ts=`// Generated from node_modules/velocex; do not edit by hand.\nexport const apiModules = ${JSON.stringify(apiModules,null,2)} as const;\nexport const apiSymbols = ${JSON.stringify(result.map(({name,path,kind})=>({name,path,kind})),null,2)} as const;\n`;
await writeFile(resolve(root,'src/api-index.ts'),ts);
console.log(`Generated ${result.length} API declaration records from ${files.length} package-export-reachable declaration files in velocex@${pkg.version}.`);
