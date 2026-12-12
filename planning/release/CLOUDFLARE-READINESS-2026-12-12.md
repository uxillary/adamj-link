# Cloudflare deployment setup — audit and preparation

12 December 2026. The initial inspection used Wrangler and GET-only Cloudflare API requests. Subsequent owner-authorised build and preview configuration changes are recorded immediately below. No deployment, test email or view-increment request was made. Secret values were neither printed nor copied into this report.

## Subsequent authorised configuration changes

**Current owner decision:** Skip preview email testing and retain the working production mail setup. Preview `RESEND_API_KEY` is intentionally absent and is not a merge blocker. No additional mail key or production credential change is required for this release. The secure-entry instructions below describe the earlier optional preview-testing route, which is no longer required.

The owner then explicitly authorised fixing the Cloudflare build settings and preparing preview bindings, while continuing to prohibit commits, pushes and deployments. The owner chose the existing live-site contact recipient for preview. At 03:12 GMT on 12 December 2026:

- Saved build command `node scripts/build-release.mjs --out dist` and output `dist/assets`.
- Pinned `NODE_VERSION=26.14.0` for production and preview, preserving all existing production variables, secrets, KV bindings, analytics settings and branch rules.
- Created the isolated `adamj-views-preview` KV namespace and bound preview `VIEWS_KV` to it. No counter data was written and production storage is unchanged.
- Configured preview `CONTACT_FROM` and `CONTACT_TO` from the existing production values, with the owner's recipient approval.
- Configured preview Turnstile using the existing widget, whose domain configuration covers this Pages project and its branch previews. The secret was transferred in memory and was not printed or saved locally.
- **Still missing: preview `RESEND_API_KEY`.** The existing production mail secret is write-only and cannot be copied from Cloudflare. No masked placeholder was saved. No local development key was available.

Read-back verification confirms the production deployment remains `f27d2ba8-aa48-49d8-b181-9e489b8687a2` and the latest preview remains `03de86a8-7d49-4a7d-a90b-5a7e259244e3`. No deployment or test email was requested. Binding changes apply on the next separately authorised deployment; the existing preview still uses its previous deployed environment.

The redacted operation record is `.local/release/p08/cloudflare-preparation-result.json`. The remaining mail key must be entered securely into the Preview environment; do not paste it into chat. After it is saved, verify the binding names again without deploying or sending mail.

To finish: open the `adamj-link` Pages project in Cloudflare, select Settings and the Preview environment, then add `RESEND_API_KEY` as an encrypted secret using an existing valid sending key. Preserve the production secret. Both available browser tools failed to initialise with `failed to write kernel assets: The system cannot find the path specified. (os error 3)`, so the secure-entry step could not be opened here. No replacement key was created or production credential rotated.

## Initial audit result, before the authorised changes

The project, production domains and production binding names are correct. The Cloudflare build configuration is still the old repository-root setup, and preview services are unconfigured. Resolve those setup differences before an authorised push or merge intended to publish the new package.

## Configuration observed before changes

| Setting | Current value |
| --- | --- |
| Pages project | `adamj-link` |
| Git repository | `uxillary/adamj-link` |
| Production branch | `main` |
| Production auto-deploy | Enabled |
| Preview auto-deploy | All branches, with all paths included |
| Build command | Empty |
| Build output directory | Empty: current repository-root setup |
| Root directory | Empty: repository root |
| Build image | v3, both environments |
| Explicit Node version | None |
| Functions compatibility date | `2025-09-06`, both environments |
| Custom domains | `adamj.link` and `www.adamj.link`, both active and validated |

Any future push to the redesign branch currently triggers a preview deployment. A push to `main`, including a completed merge reaching that branch, triggers production deployment. No such action was performed during this audit.

## Build settings subsequently applied

| Setting | Saved value |
| --- | --- |
| Build command | `node scripts/build-release.mjs --out dist` |
| Build output directory | `dist/assets` |
| Root directory | Keep the repository root |
| Build runtime | `NODE_VERSION=26.14.0`, the locally tested runtime |

The allowlisted release package puts only public static assets under `dist/assets`; the existing root `functions/` is retained for the normal Pages Functions build. Do not point production at the repository root for this release. Cloudflare deploys the configured build output directory: [build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/). The v3 build image receives rolling runtime updates; pinning Node makes the build more reproducible: [build image documentation](https://developers.cloudflare.com/pages/configuration/build-image/).

## Initial environment bindings, before preparation

| Binding or variable | Production | Preview |
| --- | --- | --- |
| `VIEWS_KV` | Configured; namespace exists | Missing |
| `RESEND_API_KEY` | Configured as a secret | Missing |
| `CONTACT_FROM` | Configured | Missing |
| `CONTACT_TO` | Configured | Missing |
| `TURNSTILE_SITE_KEY` | Configured | Missing |
| `TURNSTILE_SECRET_KEY` | Configured as a secret | Missing |

Production KV resolves to the existing `adamj-views` namespace. Its values were not changed. The configured production Turnstile widget is managed mode, with `adamj.link`, `www.adamj.link` and `adamj-link.pages.dev` listed in its domain configuration. Its keys were not printed or changed.

For a functional provider preview, configure preview bindings deliberately, using separate preview storage and an agreed contact-test recipient. Until then, preview should be treated as a visual-only environment: it cannot qualify real contact delivery or KV-backed view behaviour. Do not silently share production storage with preview. No preview secrets or namespaces were created or copied during this audit.

Configured binding names do not prove mail-provider delivery. Sending a real test message remains a separate, explicit owner-authorised action.

## Read-only availability checks

- `https://adamj.link/` and `https://www.adamj.link/`: HTTP 200 over HTTPS.
- Production `/api/views?path=/`: HTTP 200 with a numeric count. This was GET-only; the source handler increments only on POST.
- Production `/api/contact-config`: HTTP 404. The active main deployment predates that endpoint, which is included in the new four-Function release candidate.
- Existing redesign preview `/api/contact-config`: HTTP 503 with an error response, consistent with missing preview configuration. No challenge was completed and no mail was sent.
- The packaged four-Function candidate also compiles using the actual configured compatibility date, `2025-09-06`. This is a local compilation, not a provider deployment or end-to-end delivery qualification.

## Current production and rollback record

- Active production deployment ID: `f27d2ba8-aa48-49d8-b181-9e489b8687a2`.
- Immutable URL: <https://f27d2ba8.adamj-link.pages.dev>.
- Status: successful production deployment from `main`.
- Source SHA: `3a3f7b0a5915f48fb70f4e268b3a227544d85700`.
- Created: 11 December 2026, 05:16 GMT.

This records the current production baseline for a later rollback decision; no rollback was executed.

The latest existing preview is `03de86a8-7d49-4a7d-a90b-5a7e259244e3`, from redesign source `6840015c1ea7fa910ca132c20ea71583dae4c457`, created on 11 December 2026 at 23:34 GMT. It predates the present uncommitted refinements. No current release candidate has been uploaded.

## Evidence and remaining action

The redacted API snapshot is ignored locally at `.local/release/p08/cloudflare-config-redacted.json`. It includes names and configured-state checks, not secret values. The account ID and CLI authentication are not part of the public release package.

The build settings and preview preparation above were subsequently authorised and applied. The owner then chose to skip preview email testing; leave preview `RESEND_API_KEY` unset and preserve production mail credentials. Read-only recheck at 03:30 GMT on 12 December confirmed the saved build settings, complete production binding names, separate preview KV, unchanged deployment IDs and active custom domains. Remote main remains `3a3f7b0a5915f48fb70f4e268b3a227544d85700`. Commits, pushes, merges and deployments remain unauthorised. Recheck automatic-deployment rules before any future push; the current settings make a push a publishing action.

API references: [Pages project settings](https://developers.cloudflare.com/api/pages/methods/get/), [custom-domain status](https://developers.cloudflare.com/api/pages/domains/methods/list/) and [Turnstile widget management](https://developers.cloudflare.com/turnstile/get-started/widget-management/api/).
