// Build a local, allowlisted Pages release candidate. Never uploads or changes Git.
// node scripts/build-release.mjs [--check] [--out dist]
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
// Local-review captures and new artwork retain explicit publication holds.
// A release must deliberately review their publication clearance first.
const held=JSON.parse(fs.readFileSync(path.join(root,'data/projects.json'),'utf8')).projects.flatMap(p=>[...(p.media.cover?.provenance?.publication==='hold'?[`${p.id}/cover`]:[]),...(p.media.gallery||[]).filter(m=>m.provenance?.publication==='hold').map(m=>`${p.id}/${m.id}`)]);
// Archive artwork lives outside the active catalogue but is still public output.
function inspectMediaClearance(directory){
  for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
    const file=path.join(directory,entry.name);
    if(entry.isDirectory())inspectMediaClearance(file);
    else if(entry.isFile()&&entry.name==='provenance.json'&&JSON.parse(fs.readFileSync(file,'utf8')).publication==='hold')held.push(path.relative(path.join(root,'public/project-library'),file).replaceAll('\\','/'));
  }
}
inspectMediaClearance(path.join(root,'public/project-library'));
if(held.length)throw Error(`Project media remain on publication hold: ${held.join(', ')}. Local preview/build-project-library remains available.`);
const args=process.argv.slice(2),check=args.includes('--check'),outIndex=args.indexOf('--out');
if(args.some((arg,i)=>!['--check','--out'].includes(arg)&&!(outIndex>=0&&i===outIndex+1)))throw Error('Use --check and/or --out <directory>');
if(outIndex>=0&&!args[outIndex+1])throw Error('Missing --out directory');
// This also runs in Cloudflare's build: a slug-badge regression cannot be published.
execFileSync(process.execPath,['--test',path.join(root,'tests/blog-feed.test.mjs')],{cwd:root,stdio:'pipe'});
for(const script of ['build-homepage.mjs','sync-site-shell.mjs','build-project-library.mjs']){
  execFileSync(process.execPath,[path.join(root,'scripts',script),'--check'],{stdio:'pipe'});
}
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const textExtensions=new Set(['.html','.css','.js','.json','.svg','.xml','.txt']);
const publicExtensions=new Set(['.gif','.ico','.json','.png','.svg','.txt','.webp','.woff2','.xml']);
const sources=[];
function add(source,role='asset'){
  const file=path.join(root,source),stat=fs.lstatSync(file);
  if(!stat.isFile()||stat.isSymbolicLink())throw Error(`Not an ordinary release file: ${source}`);
  const original=fs.readFileSync(file);
  const bytes=textExtensions.has(path.extname(source))||source.endsWith('_headers')?Buffer.from(original.toString('utf8').replace(/\r\n/g,'\n')):original;
  if(bytes.length>25*1024*1024)throw Error(`File exceeds Pages' 25 MiB limit: ${source}`);
  sources.push({source,role,bytes,path:(role==='asset'?'assets/':'')+source,sha256:sha(bytes)});
}
function walk(dir,accept){
  for(const entry of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
    const name=dir+'/'+entry.name;
    if(entry.isSymbolicLink())throw Error(`Symlinks are excluded from release: ${name}`);
    if(entry.isDirectory())walk(name,accept);else if(accept(name))add(name);
    else throw Error(`Unreviewed file type in public assets: ${name}`);
  }
}
for(const file of ['index.html','about.html','contact.html','privacy.html','terms.html','site-info.html','404.html','projects/index.html','robots.txt','sitemap.xml','_headers','data/projects.json','data/homepage.json'])add(file);
walk('public',name=>publicExtensions.has(path.extname(name))||name==='public/_headers');
for(const name of fs.readdirSync(path.join(root,'styles')).sort())if(name.endsWith('.css'))add('styles/'+name);
for(const name of ['theme.js','main.js','human-challenge.js','contact-protection.js','infinite-curios-posts.js','gh-contribs.js','tailwind-config.js','living-artwork.js','project-artwork.js','project-details.js','media-gallery.js','project-library.js','homepage.js'])add('scripts/'+name);
for(const name of ['contact.js','contact-config.js','views.js','infinite-curios-latest.js'])add('functions/api/'+name,'function');
sources.sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0);
const candidateId=sha(sources.map(s=>`${s.path}\0${s.bytes.length}\0${s.sha256}\n`).join(''));
const destination=path.resolve(root,outIndex<0?`.local/release/p08/candidate-${candidateId.slice(0,16)}`:args[outIndex+1]);
const relative=path.relative(root,destination).replaceAll('\\','/');
if(relative!=='dist'&&!relative.startsWith('.local/release/'))throw Error('Release output must be dist or a directory inside .local/release/');
for(let ancestor=destination;ancestor!==path.dirname(ancestor);ancestor=path.dirname(ancestor))if(fs.existsSync(ancestor)&&fs.lstatSync(ancestor).isSymbolicLink())throw Error('Release output must not traverse a symlink');
const records=sources.map(({bytes,...s})=>({...s,bytes:bytes.length}));
const manifest={schemaVersion:1,candidateId,textConvention:'UTF-8 text uses LF; binary/font/image bytes are copied unchanged',baseCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),branch:execFileSync('git',['branch','--show-current'],{cwd:root,encoding:'utf8'}).trim(),assets:records.filter(s=>s.role==='asset').length,functions:records.filter(s=>s.role==='function').length,totalBytes:sources.reduce((n,s)=>n+s.bytes.length,0),files:records};
const expected=new Set([...sources.map(s=>s.path),'release-manifest.json']);
if(fs.existsSync(destination)){
  const inspect=dir=>{for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isSymbolicLink())throw Error('Symlink in release output');if(e.isDirectory())inspect(f);else if(!expected.has(path.relative(destination,f).replaceAll('\\','/')))throw Error('Unexpected file in release output; choose a fresh directory')}};
  inspect(destination);
}
for(const source of sources){
  const target=path.join(destination,source.path);
  if(fs.existsSync(target)){if(sha(fs.readFileSync(target))!==source.sha256)throw Error(`Release output differs: ${source.path}`)}
  else if(check)throw Error(`Missing release file: ${source.path}`);
  else{fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,source.bytes,{flag:'wx'})}
}
const manifestFile=path.join(destination,'release-manifest.json');
if(check){const actual=JSON.parse(fs.readFileSync(manifestFile,'utf8'));if(actual.candidateId!==candidateId||JSON.stringify(actual.files)!==JSON.stringify(records))throw Error('Release manifest differs')}
else if(!fs.existsSync(manifestFile))fs.writeFileSync(manifestFile,JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
else if(JSON.parse(fs.readFileSync(manifestFile,'utf8')).candidateId!==candidateId)throw Error('Existing release manifest differs');
console.log(JSON.stringify({candidateId,directory:relative,assets:manifest.assets,functions:manifest.functions,bytes:manifest.totalBytes,check}));
