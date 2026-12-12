// Local review only: public files, real read-only data, no messages or analytics sent.
// node scripts/serve-preview.mjs [--port 43807] [--headers]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const args=process.argv.slice(2),portIndex=args.indexOf('--port'),port=Number(portIndex<0?43807:args[portIndex+1]);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Invalid local preview port');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.gif':'image/gif','.txt':'text/plain; charset=utf-8'};
const allowed=new Map();
for(const name of fs.readdirSync(root))if(name.endsWith('.html'))allowed.set('/'+name,path.join(root,name));
for(const dir of ['public','scripts','styles','data','projects']){
  const walk=sub=>{for(const e of fs.readdirSync(sub,{withFileTypes:true})){const file=path.join(sub,e.name);if(e.isDirectory())walk(file);else if(mime[path.extname(file)]&&!e.name.includes('template'))allowed.set('/'+path.relative(root,file).replaceAll('\\','/'),file)}};
  walk(path.join(root,dir));
}
const cache=new Map();
globalThis.caches={default:{async match(request){const hit=cache.get(request.url);return hit&&Date.now()-hit.at<300000?hit.response.clone():undefined},async put(request,response){cache.set(request.url,{at:Date.now(),response:response.clone()})}}};
const security={};
if(args.includes('--headers'))for(const line of fs.readFileSync(path.join(root,'_headers'),'utf8').split(/\r?\n/)){const m=line.match(/^  ([^:]+): (.+)$/);if(m&&m[1].toLowerCase()!=='cache-control')security[m[1]]=m[2]}
http.createServer(async(req,res)=>{
  const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...security});res.end(JSON.stringify(data))};
  try{
    const url=new URL(req.url,'http://localhost'),name=decodeURIComponent(url.pathname);
    if(name==='/api/contact'){json(503,{error:'Local website preview: no message was sent. Please use the email link for a real enquiry.'});return}
    if(name==='/api/contact-config'){json(503,{error:'Local preview: secure delivery is disabled. No message was sent. Please use the email link for a real enquiry.'});return}
    if(name==='/api/views'){
      if(!['GET','POST'].includes(req.method)){json(405,{error:'Method not allowed'});return}
      const upstream=new URL('https://adamj.link/api/views');upstream.searchParams.set('path',url.searchParams.get('path')||'/');
      const result=await fetch(upstream,{method:'GET',signal:AbortSignal.timeout(10000)});
      json(result.status,await result.json());return;
    }
    if(name==='/api/infinite-curios-latest'){
      const {onRequestGet}=await import(pathToFileURL(path.join(root,'functions/api/infinite-curios-latest.js')).href);
      const result=await onRequestGet({request:new Request('http://localhost/api/infinite-curios-latest')});
      json(result.status,await result.json());return;
    }
    if(!['GET','HEAD'].includes(req.method)){json(405,{error:'Method not allowed'});return}
    const route=name==='/'?'/index.html':['/projects','/projects/'].includes(name)?'/projects/index.html':name;
    const file=allowed.get(route);if(!file){res.writeHead(404);res.end();return}
    let content=fs.readFileSync(file);const type=mime[path.extname(file)];
    // Keep production tracking markup in Git, but do not send local reviews to analytics.
    if(type.startsWith('text/html'))content=content.toString('utf8').replace(/<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js[^"\n]*"><\/script>/g,'');
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...security});
    res.end(req.method==='HEAD'?undefined:content);
  }catch{json(502,{error:'Preview data source unavailable',items:[]})}
}).listen(port,'127.0.0.1',()=>console.log(`Local website preview http://127.0.0.1:${port}/ (contact delivery and analytics disabled; views read-only)`));
