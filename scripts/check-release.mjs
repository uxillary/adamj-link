// Validate a built local candidate; never deploys or invokes live API providers.
// node scripts/check-release.mjs .local/release/p08/candidate-<id>
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
const directory=path.resolve(process.argv[2]||''),file=path.join(directory,'release-manifest.json');
if(!process.argv[2]||!fs.existsSync(file))throw Error('Pass the built candidate directory');
const manifest=JSON.parse(fs.readFileSync(file,'utf8')),assetPaths=new Set(manifest.files.filter(f=>f.role==='asset').map(f=>f.source));
const expected=new Set(['release-manifest.json',...manifest.files.map(f=>f.path)]);
function inspect(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const name=path.join(dir,entry.name);if(entry.isSymbolicLink())throw Error('Symlink in candidate');if(entry.isDirectory())inspect(name);else if(!expected.has(path.relative(directory,name).replaceAll('\\','/')))throw Error('Unmanifested file in candidate: '+name)}}
inspect(directory);
const digest=value=>createHash('sha256').update(value).digest('hex');
let references=0;
function verifyReference(reference,source){
  if(!reference||/^(?:[a-z]+:|\/\/|#)/i.test(reference)||reference.includes('${'))return;
  let target=new URL(reference,'https://local.invalid/'+source).pathname;
  target=decodeURIComponent(target).replace(/^\//,'');
  if(!target)target='index.html';if(target==='projects'||target==='projects/')target='projects/index.html';
  references++;
  if(!assetPaths.has(target))throw Error(`Missing release reference in ${source}: ${reference}`);
}
for(const record of manifest.files){
  if(record.path.includes('..')||path.isAbsolute(record.path))throw Error('Unsafe manifest path');
  const bytes=fs.readFileSync(path.join(directory,record.path));
  if(bytes.length!==record.bytes||digest(bytes)!==record.sha256)throw Error('Release hash mismatch: '+record.path);
  if(record.role!=='asset')continue;
  if(/^(?:planning|context|docs|homepage|functions|\.git|\.local)\//.test(record.source)||record.source.endsWith('.mjs')||record.source.includes('template'))throw Error('Non-public source in assets: '+record.source);
  const extension=path.extname(record.source),text=['.html','.css','.js','.json','.xml'].includes(extension)?bytes.toString('utf8'):'';
  if(['.html','.xml'].includes(extension))for(const match of text.matchAll(/(?:src|href)=["']([^"']+)["']/g))verifyReference(match[1],record.source);
  if(extension==='.html')for(const match of text.matchAll(/srcset="([^"]+)"/g))for(const item of match[1].split(','))verifyReference(item.trim().split(/\s+/)[0],record.source);
  if(extension==='.css')for(const match of text.matchAll(/url\(["']?([^)'"\s]+)["']?\)/g))verifyReference(match[1],record.source);
  if(extension==='.js')for(const match of text.matchAll(/\bfrom\s+['"](\.[^'"]+)['"]/g))verifyReference(match[1],record.source);
  if(record.source==='public/favicon/manifest.json')for(const icon of JSON.parse(text).icons)verifyReference(icon.src,record.source);
}
const calculated=digest(manifest.files.map(f=>`${f.path}\0${f.bytes}\0${f.sha256}\n`).join(''));
if(calculated!==manifest.candidateId)throw Error('Candidate identity differs');
const catalogue=JSON.parse(fs.readFileSync(path.join(directory,'assets/data/projects.json'),'utf8'));
for(const project of catalogue.projects){
  for(const media of [project.media.cover,...project.media.cover.srcset,project.media.brand,...(project.media.motion?.layers.filter(l=>l.kind!=='sprite')||[]),...Object.values(project.media.motion?.clips||{}),...(project.media.gallery||[]).flatMap(g=>[...g.srcset,g.thumbnail,g.full])].filter(Boolean))verifyReference(media.src,'data/projects.json');
}
console.log(JSON.stringify({candidateId:manifest.candidateId,verifiedFiles:manifest.files.length,staticReferences:references,projects:catalogue.projects.length,privateSourcesInAssets:0}));
