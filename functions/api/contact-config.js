// Only the public widget key reaches the browser. Secrets remain in Pages.
export function onRequest({ request, env }) {
  const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
  if (request.method !== 'GET') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: { ...headers, allow: 'GET' } });
  const ready = env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY && env.RESEND_API_KEY && env.CONTACT_TO && env.CONTACT_FROM;
  return new Response(JSON.stringify(ready ? { sitekey: env.TURNSTILE_SITE_KEY } : {
    error: 'The contact form is temporarily unavailable. Please email mail@adamj.link.'
  }), { status: ready ? 200 : 503, headers });
}
