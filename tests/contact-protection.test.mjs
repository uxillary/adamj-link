import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../scripts/contact-protection.js',import.meta.url),'utf8');
const tick = () => new Promise(resolve=>setImmediate(resolve));

function browser({width=420,configStatus=200,config={sitekey:'public-key'},scriptError=false}={}) {
  const rendered=[],removed=[],inserted=[],scripts=[],executed=[];
  const host = {before:node=>inserted.push(node)};
  const form = {clientWidth:width,querySelector:()=>host};
  const document = {
    getElementById:()=>form,
    documentElement:{classList:{contains:()=>true}},
    createElement:tag=>({tag,setAttribute(){},classList:{add(){}},remove(){this.removed=true}}),
    head:{appendChild(script){scripts.push(script);queueMicrotask(()=>scriptError?script.onerror():script.onload())}}
  };
  const turnstile={
    render(node,options){rendered.push({node,options});return 'widget-'+rendered.length},
    execute:id=>executed.push(id),remove:id=>removed.push(id)
  };
  const window=scriptError?{}:{turnstile};
  vm.runInNewContext(source,{window,document,fetch:async()=>Response.json(config,{status:configStatus}),AbortSignal,DOMException,Promise,setTimeout,clearTimeout});
  return {api:window.contactProtection,rendered,removed,inserted,scripts,executed};
}

test('security stays outside the circuit, executes on demand and returns a fresh token',async t=>{
  const b=browser();t.after(()=>b.api.reset());
  assert.equal(b.rendered.length,0);
  const token=b.api.getToken();await tick();
  const {options}=b.rendered[0];
  assert.equal(options.action,'contact');
  assert.equal(options.execution,'execute');
  assert.equal(options.appearance,'interaction-only');
  assert.equal(options['response-field'],false);
  assert.equal(options.size,'flexible');
  assert.deepEqual(b.executed,['widget-1']);
  options.callback('token-one');assert.equal(await token,'token-one');
  const next=b.api.getToken();await tick();
  assert.ok(b.inserted[0].removed);
  assert.deepEqual(b.removed,['widget-1']);
  b.rendered[1].options.callback('token-two');assert.equal(await next,'token-two');
});

test('narrow forms can display the compact fallback challenge without overflow',async t=>{
  const b=browser({width:268});t.after(()=>b.api.reset());
  const token=b.api.getToken();await tick();
  assert.equal(b.rendered[0].options.size,'compact');
  b.rendered[0].options.callback('mobile-token');assert.equal(await token,'mobile-token');
});

test('missing configuration fails closed and does not load third-party scripts',async()=>{
  const b=browser({configStatus:503,config:{error:'Please email instead.'}});
  await assert.rejects(b.api.getToken(),/Please email instead/);
  assert.equal(b.scripts.length,0);assert.equal(b.rendered.length,0);
});

test('a blocked script fails safely, can be retried, and never returns a bypass token',async()=>{
  const b=browser({scriptError:true});
  for(let i=0;i<2;i++)await assert.rejects(b.api.getToken(),/could not load/);
  assert.equal(b.scripts.length,2);assert.ok(b.scripts.every(script=>script.removed));
});

test('reset cancels pending verification and ignores stale provider callbacks',async t=>{
  const b=browser();t.after(()=>b.api.reset());
  const pending=b.api.getToken();const rejected=assert.rejects(pending,error=>error.name==='AbortError');
  await tick();b.api.reset();await rejected;
  b.rendered[0].options.callback('stale-token');
  assert.ok(b.inserted[0].removed);
  const next=b.api.getToken();await tick();
  b.rendered[0].options.callback('stale-token-again');
  b.rendered[1].options.callback('fresh-token');assert.equal(await next,'fresh-token');
});

test('provider errors, expiry, timeout and empty callbacks all require a new attempt',async t=>{
  const b=browser();t.after(()=>b.api.reset());
  for(const callback of ['error-callback','expired-callback','timeout-callback','callback']) {
    const token=b.api.getToken();const failure=assert.rejects(token,/could not load|expired|timed out/);await tick();
    b.rendered.at(-1).options[callback]('');await failure;
  }
});

test('an interactive challenge gets clear status feedback',async t=>{
  const b=browser();t.after(()=>b.api.reset());let status='';
  const token=b.api.getToken(value=>status=value);await tick();
  b.rendered[0].options['before-interactive-callback']();
  assert.match(status,/additional security check/);
  b.rendered[0].options.callback('valid');await token;
});
