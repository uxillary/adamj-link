// Offline security contract tests. Never calls Cloudflare or sends email.
import {test, beforeEach, afterEach, mock} from 'node:test';
import assert from 'node:assert/strict';
import {onRequest as contact} from '../functions/api/contact.js';
import {onRequest as config} from '../functions/api/contact-config.js';

const env = { TURNSTILE_SITE_KEY: 'public-key', TURNSTILE_SECRET_KEY: 'private-key', RESEND_API_KEY: 'mail-key', CONTACT_FROM: 'Site <site@example.com>', CONTACT_TO: 'owner@example.com' };
const valid = { name: ' Visitor ', email: ' visitor@example.com ', message: ' Hello\nAdam. ', website: '', turnstileToken: 'valid-token' };
const verified = { success: true, hostname: 'adamj.link', action: 'contact' };
const reply = (data, status = 200) => Response.json(data, {status});
const calls = [];
let verifyResponse, mailResponse;
beforeEach(() => {
  calls.length = 0;
  verifyResponse = () => reply(verified);
  mailResponse = () => reply({id:'offline-mail'});
  mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({url,init});
    if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') return verifyResponse();
    if (url === 'https://api.resend.com/emails') return mailResponse();
    throw Error('Unexpected outbound request');
  });
});
afterEach(() => mock.restoreAll());
function request(payload = valid, options = {}) {
  const {headers = {}, body = JSON.stringify(payload), ...rest} = options;
  return new Request('https://adamj.link/api/contact', {method:'POST', headers:{origin:'https://adamj.link','content-type':'application/json','cf-connecting-ip':'192.0.2.1',...headers},body,...rest});
}
const send = (payload, options, bindings = env) => contact({request:request(payload, options),env:bindings});
const mailCalls = () => calls.filter(call=>call.url.includes('resend.com'));

test('mail follows successful server verification, with hostname/action and trusted IP', async () => {
  const response = await send();
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{success:true});
  assert.equal(response.headers.get('cache-control'),'no-store');
  assert.equal(calls.length,2);
  assert.equal(calls[0].init.body.get('secret'),env.TURNSTILE_SECRET_KEY);
  assert.equal(calls[0].init.body.get('response'),valid.turnstileToken);
  assert.equal(calls[0].init.body.get('remoteip'),'192.0.2.1');
  const mail = JSON.parse(calls[1].init.body);
  assert.equal(mail.reply_to,'visitor@example.com');
  assert.equal(mail.text,'From: Visitor <visitor@example.com>\n\nHello\nAdam.');
  assert.equal(mail.from,env.CONTACT_FROM);
  assert.equal(mail.to,env.CONTACT_TO);
  assert.match(calls[1].init.headers['Idempotency-Key'],/^contact\/[a-f0-9]{64}$/);
});

test('direct calls cannot bypass verification by supplying circuit state', async () => {
  for (const token of [undefined, null, '', 42, ' '.repeat(8), 'x'.repeat(2049)]) {
    assert.equal((await send({...valid,turnstileToken:token,validated:true,solved:true})).status,403);
  }
  assert.equal(calls.length,0);
});

test('invalid, expired, reused, wrong-host and wrong-action tokens never send mail', async () => {
  for (const result of [{success:false},{success:false,'error-codes':['timeout-or-duplicate']},{...verified,hostname:'attacker.example'},{...verified,action:'login'},{success:true},null]) {
    verifyResponse = () => reply(result);
    assert.equal((await send()).status,403);
  }
  assert.equal(mailCalls().length,0);
});

test('configuration and verification outages fail closed without exposing providers or secrets', async () => {
  for (const key of Object.keys(env)) assert.equal((await send(valid,undefined,{...env,[key]:''})).status,503);
  assert.equal(calls.length,0);
  for (const result of [()=>reply({},500),()=>{throw Error('private diagnostic')},()=>new Response('not json')]) {
    verifyResponse = result;
    const response = await send();
    assert.equal(response.status,503);
    const text = await response.text();
    assert.ok(!text.includes('private-key') && !text.includes('private diagnostic'));
  }
  assert.equal(mailCalls().length,0);
});

test('rejects cross-origin, originless, unsupported method and non-JSON requests', async () => {
  for (const origin of ['https://attacker.example','null','']) assert.equal((await send(valid,{headers:{origin}})).status,403);
  assert.equal((await send(valid,{headers:{'content-type':'text/plain'}})).status,415);
  const response = await contact({request:new Request('https://adamj.link/api/contact'),env});
  assert.equal(response.status,405);
  assert.equal(response.headers.get('allow'),'POST');
  assert.equal(calls.length,0);
});

test('bounded JSON parsing rejects malformed, oversized and invalid UTF-8 bodies', async () => {
  for (const body of ['{','null','[]','true','"string"']) assert.equal((await send(valid,{body})).status,400);
  assert.equal((await send(valid,{body:'x'.repeat(32769)})).status,413);
  assert.equal((await send(valid,{headers:{'content-length':'999999'}})).status,413);
  assert.equal((await send(valid,{body:new Uint8Array([0xff,0xfe])})).status,400);
  const stream = new ReadableStream({start(controller){controller.enqueue(new Uint8Array(20000));controller.enqueue(new Uint8Array(20000));controller.close()}});
  assert.equal((await send(valid,{body:stream,duplex:'half'})).status,413);
  assert.equal(calls.length,0);
});

test('honeypot, types, size bounds, blank fields and header injection are enforced on server', async () => {
  const invalid = [
    {website:'https://spam.example'}, {website:[]}, {name:{}}, {name:''}, {name:' '.repeat(10)}, {name:'x'.repeat(101)}, {name:'A\r\nB'},
    {email:42}, {email:'invalid'}, {email:'a@b.example\r\nBcc: bad@example.com'}, {email:'x'.repeat(255)+'@example.com'},
    {message:[]},{message:''},{message:' '.repeat(10)},{message:'x'.repeat(5001)},{message:'Hi\0Adam'}
  ];
  for (const change of invalid) assert.equal((await send({...valid,...change})).status,400,JSON.stringify(change));
  assert.equal(calls.length,0);
});

test('mail failures are retryable and not reported as successful delivery', async () => {
  for (const result of [()=>reply({error:'upstream internal'},429),()=>{throw Error('private mail diagnostic')}]) {
    mailResponse = result;
    const response = await send();
    assert.equal(response.status,502);
    const body = await response.json();
    assert.equal(body.success,undefined);
    assert.ok(!body.error.includes('private'));
  }
});

test('even concurrent accepted replays share a stable Resend idempotency key', async () => {
  await Promise.all([send(),send()]);
  const keys = mailCalls().map(call=>call.init.headers['Idempotency-Key']);
  assert.equal(keys.length,2);
  assert.equal(keys[0],keys[1]);
  await send({...valid,turnstileToken:'different-token'});
  assert.notEqual(mailCalls()[2].init.headers['Idempotency-Key'],keys[0]);
});

test('configuration exposes only the public site key and never enables an unconfigured form', async () => {
  const request = new Request('https://adamj.link/api/contact-config');
  const response = config({request,env});
  assert.deepEqual(await response.json(),{sitekey:'public-key'});
  assert.equal(response.headers.get('cache-control'),'no-store');
  for (const key of Object.keys(env)) assert.equal(config({request,env:{...env,[key]:''}}).status,503);
  assert.equal(config({request:new Request(request.url,{method:'POST'}),env}).status,405);
  assert.equal(calls.length,0);
});
