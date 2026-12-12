// Reuse the homepage shell on existing secondary pages, without changing their main content.
// Run after build-homepage.mjs; build-project-library.mjs uses the same homepage authority.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=name=>readFileSync(path.join(root,name),'utf8').replace(/\r\n/g,'\n');
const home=read('index.html');
const extract=pattern=>{const match=home.match(pattern);if(!match)throw Error('Shared homepage shell is missing');return match[0]};
const header=extract(/<header class="site-header"[\s\S]*?<\/header>/);
const footer=extract(/<footer class="site-footer"[\s\S]*?<\/footer>/);
const utilities=extract(/<div class="utility-controls site-utilities"[\s\S]*?<\/div>/);
for(const name of ['about.html','contact.html','privacy.html','terms.html','site-info.html','404.html']){
  const before=read(name);
  for(const pattern of [/<header class="(?:site-header|relative sticky)[\s\S]*?<\/header>/,/<footer class="site-footer">[\s\S]*?<\/footer>/,/<div class="utility-controls[\s\S]*?<\/div>/])if(!pattern.test(before))throw Error(`Missing shell in ${name}`);
  let result=before.replace(/<header class="(?:site-header|relative sticky)[\s\S]*?<\/header>/,header)
    .replace(/<footer class="site-footer">[\s\S]*?<\/footer>/,footer.replace(`href="/${name}"`,`href="/${name}" aria-current="page"`))
    .replace(/<div class="utility-controls[\s\S]*?<\/div>/,utilities);
  result=result.replace(/<body class="([^"]*)"/,(_,classes)=>`<body class="${classes.includes('site-shell')?classes:'site-shell '+classes}"`);
  if(!result.includes('href="/styles/site-shell.css"'))result=result.replace('</head>','<link rel="stylesheet" href="/styles/site-shell.css">\n</head>');
  if(process.argv.includes('--check')){if(before!==result)throw Error(`Shell is stale in ${name}`)}else if(before!==result)writeFileSync(path.join(root,name),result);
}
console.log('Shared B shell is current on all six secondary pages; main content is preserved.');
