#!/usr/bin/env node
// node setup.mjs <project folder> [--example [harrison]]   copies the kit and a starting film, installs playwright
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const HERE=path.dirname(fileURLToPath(import.meta.url)),SKILL=path.dirname(HERE),dst=process.argv[2]&&path.resolve(process.argv[2]),xi=process.argv.indexOf('--example'),ex=xi>0&&(process.argv[xi+1]==='harrison'?'example-harrison':'example');
if(!dst){console.error('usage: node setup.mjs <project folder> [--example [harrison]]');process.exit(1)}
if(fs.existsSync(path.join(dst,'web','story.js'))){console.error('There is already a film in '+dst+'. Choose another folder.');process.exit(1)}
fs.mkdirSync(dst,{recursive:true});fs.cpSync(HERE,dst,{recursive:true,filter:s=>!/setup\.mjs$|node_modules|\.venv/.test(s)});fs.cpSync(path.join(SKILL,ex||'template'),dst,{recursive:true});for(const d of['audio','work','out'])fs.mkdirSync(path.join(dst,d),{recursive:true});
fs.writeFileSync(path.join(dst,'package.json'),JSON.stringify({name:'cartoon-short',private:true,type:'module',dependencies:{playwright:'^1.49.0'}},null,1));
const sh=(c,a)=>spawnSync(c,a,{cwd:dst,stdio:'inherit',shell:process.platform==='win32'}).status===0;
if(!process.argv.includes('--no-install')){sh('npm',['install','--no-audit','--no-fund','--silent'])||console.error('npm install failed: run it again in '+dst);sh('npx',['playwright','install','chromium'])||console.error('browser download failed: run "npx playwright install chromium" in '+dst)}
spawnSync(process.execPath,['short.mjs','doctor'],{cwd:dst,stdio:'inherit'});console.log('\nProject ready: '+dst);
