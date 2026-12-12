const MAX_BODY_BYTES = 32768;
const json = (status, data, extra = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...extra }
});
const unavailable = () => json(503, { code: 'service_unavailable', error: 'The contact form is temporarily unavailable. Please email mail@adamj.link.' });

async function readPayload(request) {
  // Content-Length alone is not sufficient: also bound streamed/chunked bodies.
  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError();
  let length = 0;
  const chunks = [];
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError();
      }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return json(405, { error: 'Method not allowed' }, { allow: 'POST' });
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin) return json(403, { error: 'Request not allowed' });
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) return json(415, { error: 'JSON required' });

  let payload;
  try { payload = await readPayload(request); }
  catch (error) { return json(error instanceof RangeError ? 413 : 400, { error: 'Invalid request' }); }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return json(400, { error: 'Invalid request' });
  const { name, email, message, website = '', turnstileToken } = payload;
  const singleLine = value => typeof value === 'string' && !/[\u0000-\u001f\u007f]/.test(value);
  if (!singleLine(name) || !name.trim() || name.trim().length > 100 ||
      !singleLine(email) || email.trim().length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email.trim()) ||
      typeof message !== 'string' || !message.trim() || message.trim().length > 5000 || message.includes('\0') ||
      typeof website !== 'string' || website !== '') return json(400, { error: 'Please check the form fields.' });

  // No missing-key fallback: direct API calls must pass the same verification.
  if (!env.TURNSTILE_SECRET_KEY || !env.TURNSTILE_SITE_KEY || !env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) return unavailable();
  if (typeof turnstileToken !== 'string' || !turnstileToken.trim() || turnstileToken.length > 2048) {
    return json(403, { code: 'verification_failed', error: 'Please retry the security check.' });
  }

  let verification;
  try {
    const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: turnstileToken });
    const ip = request.headers.get('cf-connecting-ip');
    if (ip) body.set('remoteip', ip);
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body, signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) return unavailable();
    verification = await response.json();
  } catch { return unavailable(); }
  if (verification?.success !== true || verification.hostname !== url.hostname || verification.action !== 'contact') {
    return json(403, { code: 'verification_failed', error: 'Please retry the security check.' });
  }

  // Turnstile replay detection converges across the network. Give Resend a
  // stable key per token too, so concurrent successful validations cannot send
  // multiple emails. Altering the payload under the same key is rejected there.
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(turnstileToken));
  const idempotencyKey = 'contact/' + Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM, to: env.CONTACT_TO, subject: 'Message from adamj.link',
        reply_to: email.trim(), text: `From: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`
      }),
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) return json(502, { error: 'Your message could not be sent. Please try again or email mail@adamj.link.' });
  } catch { return json(502, { error: 'The email service is unavailable. Please try again or email mail@adamj.link.' }); }
  return json(200, { success: true });
}
