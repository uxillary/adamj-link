# Human Verification

## Purpose

The homepage and standalone contact form share **Make contact**, a small circuit
interaction in `scripts/human-challenge.js` and `styles/human-challenge.css`.
Visitors bridge their point to Adam's; the completed circuit carries one brief mint
pulse, shows a checkmark and says “Connection made. Hello, human.”

The compact cyberpunk treatment caps the panel at 420px wide and approximately
176px tall at its resting size. Mint/copper corner brackets, diamond contacts,
subtle grid illumination and a glowing completed trace reuse the site's theme
tokens. Touch targets remain 48px despite the smaller visible contacts. The
homepage's introductory verification copy disappears when the circuit opens.

The circuit is the friendly interaction layer. Actual abuse protection is enforced
by `/api/contact` using Cloudflare Turnstile's Siteverify service. Completing or
forging the circuit's browser event cannot bypass the server's token check.
No anti-spam system guarantees that every accepted visitor is human.

## Server protection

- `scripts/contact-protection.js` loads the public site key from
  `/api/contact-config` only when Send is pressed, then loads Cloudflare's official
  script. It requests a fresh token for each send attempt using action `contact`.
- The Managed widget uses `appearance: interaction-only` and `execution: execute`.
  Normal background verification adds no panel height. If Cloudflare requires
  interaction, its challenge is displayed below the circuit, above Send. Narrow
  forms use the compact widget. Never hide or restyle Cloudflare's iframe.
- The server calls Siteverify before Resend, checks `success === true`, exact
  request hostname and action `contact`. Missing, malformed, expired/reused and
  wrong-host/action tokens cannot reach the mail provider.
- Turnstile tokens expire after five minutes and reuse detection is eventually
  consistent. A SHA-256 hash of the token is also sent as Resend's idempotency key,
  preventing duplicate emails from concurrent accepted redemptions of that token.
  Resend retains these keys for 24 hours. Tokens and secrets are never logged.
- POST and same-origin JSON are required. Bodies are bounded to 32 KiB even when
  streamed without Content-Length. Name/email/message types, lengths and control
  characters are checked server-side. A hidden `website` honeypot must be empty.
- Request and verification responses use `Cache-Control: no-store`. The widget
  configuration endpoint returns only the public site key, never the secret.
- Missing configuration or verification service failures fail closed with an
  email alternative. Verification and mail calls have bounded timeouts. Retries
  retain the message and obtain a fresh token; no client-only fallback exists.
- The trusted Cloudflare connecting IP is passed to Siteverify when available.
  This implementation does not store IPs or introduce a database. It does not
  implement a distributed IP rate limiter or classify message content. An edge
  rate-limiting rule can be added separately if required by observed abuse.

## Cloudflare configuration

The Pages production environment requires `TURNSTILE_SITE_KEY` (public/plain text)
and `TURNSTILE_SECRET_KEY` (encrypted secret), alongside `RESEND_API_KEY`,
`CONTACT_FROM` and `CONTACT_TO`. Configure a **Managed** widget for the site's
actual domains; leave pre-clearance disabled. Set up preview environments with
their own allowed hostnames/keys if contact delivery is needed there. The server
always checks the exact hostname of the incoming request.

`_headers` permits `https://challenges.cloudflare.com` in `script-src` and
`frame-src`. The privacy page explains Turnstile processing. Both contact pages
load the shared security controller before `main.js`. The release allowlist
includes that controller and the configuration Function. Local credential files
are ignored and excluded from the release assets.

Changing Pages environment settings prepares future deployments; publishing the
updated Functions and frontend together is required to activate this protection.
Do not deploy just the backend or just the frontend. Existing pages without the
new security controller cannot supply the required token.

On 11 December 2026 the Managed widget `adamj.link — Contact` was created for
`adamj.link`, `www.adamj.link` and `adamj-link.pages.dev`. Its public key and
encrypted secret were verified in the `adamj-link` Pages **production** settings.
Existing mail settings were preserved. This setup did not publish a deployment;
the updated code must still be released together. Preview environment credentials
were not changed.

References: [Siteverify and token reuse](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/),
[widget appearance/execution](https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/widget-configurations/),
[Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Interaction contract

- Reveal on message focus or the explicit Make contact button. Explicit reveal
  focuses the visitor's point; automatic reveal leaves focus in the message.
- Drag You to Adam, or select You then Adam with taps/clicks. There is no time
  limit, precision tracing requirement or penalty for an incomplete connection.
- Keyboard: Tab between native buttons; Enter/Space selects each point.
  Arrow Right moves from the selected starting point to Adam. Escape cancels an
  unfinished connection and returns focus to You.
- Endpoints have 48px targets. Status changes are announced politely; selected
  states, a checkmark and text supplement colour. Reduced motion removes the
  completion animation and transitions. The circuit has no idle animation or
  downloaded artwork. Turnstile loads separately on send.
- Reset changes the circuit layout, preserves focus on Reset and emits
  `human:reset`. Completing emits `human:solved` once per connection.
- The form controller in `scripts/main.js` gates Send and preserves retry state
  after a delivery error. Reset revokes completion; Reset is disabled while sending.
  Programmatic resets also cancel pending verification. Once a mail request has
  reached the server, a browser reset cannot recall it.
- Keep the existing `window.humanChallenge.reset()` API. Each render aborts its
  previous event handlers. Source homepage edits belong in
  `homepage/homepage.template.html`; regenerate `index.html` afterwards.

## Local qualification

Checked on both contact surfaces: tap and keyboard completion, wrong-endpoint
feedback, reset/relocking, Escape cancellation, successful and incomplete mouse
drags, and delivery-error recovery against the preview's disabled mail endpoint.
Reviewed the homepage at 390px and desktop widths in dark and light themes.
Reduced-motion behaviour is implemented in the component stylesheet; physical
touch devices and screen-reader announcements still merit manual device testing.

Run `node --test tests/contact.test.mjs tests/contact-protection.test.mjs` for the
17 offline security and lifecycle checks. These mock provider responses and never
send email. `scripts/serve-preview.mjs` deliberately disables secure delivery and
returns an explanatory 503 from `/api/contact-config`; browser verification
confirmed that the message is retained, retry/reset recover, and no third-party
widget loads or mail request is issued. A separate real Siteverify check through
the handler returned 403 for an intentionally invalid token, with mail-provider
requests explicitly blocked. The Pages Functions also compiled successfully with
Wrangler. Real provider success
and Cloudflare's risk-based interactive escalation require a separately authorised
deployed test. Do not use production mail for automated smoke tests.

---

## Philosophy

Verification should feel like part of the interface rather than an interruption.

Avoid:

- traditional CAPTCHAs
- difficult puzzles
- frustrating interactions

---

## Principles

Security should support usability.

The experience should remain accessible while discouraging automated abuse.
