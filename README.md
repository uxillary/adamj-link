# adamj.link

Personal web hub for Adam Johnston: a static-first identity site that brings together projects, writing, GitHub activity, contact, and trust/legitimacy pages.

The site has moved beyond the original ultra-light landing page. It is now a living portfolio and activity surface for Adam's wider internet ecosystem, with a handcrafted visual direction, live-ish data, and Cloudflare Pages Functions for the small dynamic pieces.

## Current Stage

- Main public entry point: `index.html`
- Supporting legitimacy pages: `about.html`, `contact.html`, `privacy.html`, `terms.html`, `site-info.html`
- Deployment target: Cloudflare Pages
- Build system: optional Node generation; checked-in static HTML is served directly
- Styling: shared tokens/shell and scoped homepage/Projects CSS; legacy secondary styles retain Tailwind CDN
- Client scripts: plain JavaScript in `scripts/`
- Serverless APIs: Cloudflare Pages Functions in `functions/api/`

## Homepage Experience

The homepage currently includes:

- The owner-accepted B / Living Creative Hub entrance, with authentic project capsules and optional Elma/Ember artwork.
- A qualified ClipSift alpha showcase, curated currently-building projects and compact routes to the twenty-project library.
- Three prominent genuine metrics, with the other four counters and full public activity in an expandable section.
- Recent GitHub activity from `public/contributions.json`.
- Writing cards sourced through the `infinite-curios.pages.dev` RSS proxy.
- A contact form with a small branded human-verification challenge.
- Shared navigation/footer, theme persistence and scroll-to-top; one optional Play/Pause control above the arrow on Home and Projects.
- Structured data, Open Graph metadata, sitemap, robots, favicons, and crawler-support pages.

## Key Systems

### Contact Form

The homepage contact form posts to:

```text
/api/contact
```

It sends email through Resend. Configure these Cloudflare Pages environment variables:

```text
RESEND_API_KEY
CONTACT_FROM
CONTACT_TO
TURNSTILE_SITE_KEY
TURNSTILE_SECRET_KEY
```

The shared **Make contact** circuit in `scripts/human-challenge.js` and `styles/human-challenge.css` unlocks Send by dragging, tapping or keyboard. `scripts/contact-protection.js` obtains a fresh Cloudflare Turnstile token on send; the server validates it before sending email. Configure a Managed Turnstile widget for the site's domains, store its secret as an encrypted Pages environment variable, and publish the frontend and Functions together. Missing configuration fails closed. See [the verification contract](context/systems/human-verification.md) for request limits, honeypot, replay protection, configuration and testing.

### Page Views

Global page views are handled by:

```text
/api/views
```

The function uses a Cloudflare KV namespace bound as:

```text
VIEWS_KV
```

Optional variables:

```text
UNIQUE_VIEWS=1
IP_SALT=<random string>
```

When unique view mode is enabled, the function stores only salted temporary IP hashes, not raw IP addresses.

### Writing Feed

The writing section fetches:

```text
/api/infinite-curios-latest
```

That function proxies the RSS feed from:

```text
https://infinite-curios.pages.dev/feed.xml
```

It returns the latest posts as JSON and rewrites legacy links to `infinite-curios.pages.dev`.

### GitHub Activity

Recent contribution cards are read from:

```text
public/contributions.json
```

The frontend renderer lives in:

```text
scripts/gh-contribs.js
```

The JSON file is generated outside this site and committed as static data, so the homepage can display recent activity without requiring a server-side GitHub token at request time.

## Repository Map

```text
.
├── index.html                  # Main one-page experience
├── about.html                  # Public identity/trust page
├── contact.html                # Standalone contact/trust page
├── privacy.html                # Privacy policy
├── terms.html                  # Terms
├── site-info.html              # Classifier/legitimacy information
├── functions/api/              # Cloudflare Pages Functions
├── scripts/                    # Browser-side behaviour
├── styles/main.css             # Custom visual system
├── public/                     # Images, icons, favicons, and static data
├── docs/                       # Operational notes
└── context/                    # Project direction, brand, architecture, roadmap notes
```

## Local Development

Use the installed Node runtime (this review used v26.14.0). No package installation is required:

```powershell
node scripts/build-homepage.mjs
node scripts/sync-site-shell.mjs
node scripts/build-project-library.mjs
node scripts/build-homepage.mjs --check
node scripts/sync-site-shell.mjs --check
node scripts/build-project-library.mjs --check
node scripts/serve-preview.mjs
```

Open [the homepage](http://127.0.0.1:43807/) or [Projects](http://127.0.0.1:43807/projects). The review server serves only public site files, reads live counters without incrementing production views, uses the existing writing handler and disables contact delivery/analytics. It does not emulate live Resend/KV delivery. Add `--port 43813 --headers` for a local mirror of the declared security policy. Stop an existing listener before starting another on its port.

Edit `homepage/homepage.template.html`, not the generated `index.html`. Project content/media live in `data/projects.json`; homepage ordering lives in `data/homepage.json` as IDs. The generated homepage supplies the shared shell to Projects and the secondary-page synchroniser. See [H02 integration and qualification](planning/homepage/H02-integration.md) and [design-system reuse](docs/design-system.md). Real Cloudflare bindings/provider delivery need a Pages-compatible runtime or later authorised deployed test.

## Deployment

Cloudflare Pages settings:

```text
Framework preset: None
Build command: node scripts/build-release.mjs --out dist
Build output directory: dist/assets
```

Deploy the allowlisted package, keeping the existing root `functions/` for the Pages Functions build. Planning files, prototypes, templates and local review material must stay outside the uploaded static directory. The release builder blocks media marked `publication: hold`, including archive artwork; public-use clearance must be reviewed before those holds are changed.

The current local preview is newer than the historical P08 release candidates. See [current merge preparation and owner clearance](planning/release/MERGE-PREPARATION-2026-12-12.md) for the reviewed source, newer activity feed and fresh local package. Build and validate the final candidate after any further source or main changes:

```powershell
node scripts/build-release.mjs --out dist
node scripts/check-release.mjs dist
```

Confirm the actual Cloudflare production/preview branch settings and record the current production deployment for rollback before an authorised push. A branch push can trigger a deployment. Real contact delivery, provider bindings and live counters still need verification in a provider preview; the local review server disables email delivery.

Required production bindings and environment variables:

```text
VIEWS_KV
RESEND_API_KEY
CONTACT_FROM
CONTACT_TO
TURNSTILE_SITE_KEY
TURNSTILE_SECRET_KEY
```

Optional production variables:

```text
UNIQUE_VIEWS
IP_SALT
```

## Maintenance Notes

- Keep `public/contributions.json` fresh when GitHub activity should change on the homepage.
- Update `sitemap.xml` when adding or removing public pages.
- Keep trust and classifier-support pages aligned with the live site: `about.html`, `contact.html`, `privacy.html`, `terms.html`, and `site-info.html`.
- Legacy GIF previews remain available in `public/gifs/`; the integrated homepage does not download them on arrival.
- Project direction and design intent live in `context/vision.md`, `context/ux-direction.md`, `context/brand.md`, and `context/architecture.md`.

## Legitimacy Resources

If the domain is misclassified by network filters, use:

- `site-info.html`
- `docs/legitimacy-checklist.md`
- `robots.txt`
- `sitemap.xml`

The intended category is portfolio / technology / business. The site is a personal creative developer hub and does not host adult, malware, gambling, or deceptive content.
