import { readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
const files=(await readdir(resolve('tests'))).filter(name=>name.endsWith('.test.mjs')).sort().map(name=>resolve('tests',name));
const result=spawnSync(process.execPath,['--test',...files],{stdio:'inherit'});if(result.error)throw result.error;process.exit(result.status??1);
