# P08 — Controlled release preparation

> **Superseded for release review:** The owner requested a stats-led homepage and visual activity refinement after this record. The old candidate/commit inventory below is historical. Review [the revised candidate](../homepage/H02-stats-refinement.md); visual acceptance is pending and all commit/publication actions remain on hold.

11 December 2026 · **Local preparation; no commit, push, merge or deployment performed.**

The owner accepted H02 and requested the next stage. They then explicitly chose **“Keep the H02-approved version for this release”** when concurrent contact-verification work appeared. That work is preserved in the editing workspace and excluded from this candidate. H02 acceptance does not mark the inherited physical-device, spoken screen-reader or deployed-service checks as passed.

## Candidate for review

- [Approved release preview](http://127.0.0.1:43817/) · [Projects](http://127.0.0.1:43817/projects)
- Candidate SHA-256: `ee1a0bae6fc96290d232a650eb56b78141f0ff450ff97792bd3883ede0ffb262`
- **185 static assets + 3 unchanged API handlers**, 47,652,368 B total. Much of that is preserved legacy imagery/GIFs; it is not initial page transfer.
- [Complete asset/function manifest](P08-candidate-manifest.json) · [Proposed commit scope](P08-commit-scope.md)

The immutable source export and candidate are ignored under `.local/release/p08/source-approved/` and `source-approved/dist/`. The accepted H02 working tree was archived before preparation. The export restores H02's form/template/controller/styles/README and keeps its original challenge. It does not overwrite the concurrently edited files. A later release commit should be isolated on a proposed `codex/p08-release` branch, leaving the editing branch and its index alone.

## Packaging and focused fixes

`scripts/build-release.mjs` checks all three static generators, creates an allowlisted package and records per-file SHA-256/size. Static files are under `assets/`; Pages Functions stay in a separate `functions/` directory. Planning, context, documentation, prototypes, templates, local archives and development/build scripts are not static assets. Text is normalised to LF for Windows/Linux reproducibility; image/font bytes are unchanged. Unexpected files or changed existing output cause an error rather than a destructive clean.

The release reference audit found nine pre-existing wrong favicon metadata paths. `public/favicon/manifest.json` and `browserconfig.xml` now point to the existing `/public/favicon/` icons. No icon or capsule artwork was regenerated. All other H02 runtime content is preserved in the approved export.

Rebuild/check **from the approved export or its eventual clean release checkout**, not the concurrently edited workspace:

```powershell
node scripts/build-release.mjs --out dist
node scripts/build-release.mjs --out dist --check
node scripts/check-release.mjs dist
```

The candidate manifest is a review record, not an instruction to upload the repository root. The proposed Pages build output is **`dist/assets`**, with the repository's existing root `functions/` used by the normal Functions build. No dashboard settings or provider bindings have been changed. Cloudflare's build output setting determines the uploaded static directory. [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)

If an authorised later CLI upload uses the standalone candidate, run from its package root so the sibling `functions/` is compiled. Do not drag-and-drop static assets and assume the API will be included: the dashboard upload does not compile a Functions folder. Keep the existing Pages architecture; no Workers migration or new CLI migration is part of this work. [Direct Upload and Functions](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## Verification

- **188 file hashes and 472 local references verified**, including responsive covers, gallery/motion assets, stylesheet URLs, module imports and favicon metadata. Twenty projects and the exact shared media contract remain present; no private source directory is in static assets.
- **41/41 packaged-page browser/API checks pass**; results are in ignored `.local/release/p08/qualification-approved.json`. Source/package comparisons hold the random challenge choices constant; a separate real challenge UI test verifies gating, retry and success. API checks use synthetic KV bindings and an intercepted mail provider; no real message is sent.
- The exact three packaged Functions compile successfully with pinned **Wrangler 4.173.1**, using local test compatibility date `2026-12-11`. Generated routes are only `/api/views`, `/api/infinite-curios-latest` and `/api/contact`. This is a local compilation, not a change to production compatibility settings or proof of live bindings. The tool/cache and compiled output stay ignored. [Functions build command](https://developers.cloudflare.com/workers/wrangler/commands/pages/)
- H02's historical acceptance evidence remains: 351 functional checks, 38 zero-violation accessibility scans, 28 content comparisons and 20 native zoom combinations. Those results apply to the approved H02 implementation, not the excluded concurrent challenge redesign.

## Git and publication gates

GitHub's default branch is `main`; the owner also identified the main site and `redesign/project-library` working branch. The read-only remote-main observation was `3a3f7b0a5915f48fb70f4e268b3a227544d85700`, a generated contributions-feed update. The local design base is `03a554a0db6141268a7110fef5dacd02fba212ec`. No fetch/merge/rebase or remote mutation was performed. Preserve newer generated feed data when the release is eventually reconciled with main, then rebuild and re-identify the final candidate.

Before any push, verify the actual Cloudflare project, production branch, preview branch filters, build command/output, compatibility settings and bindings. These are not proved by the GitHub default branch or the README. A branch push may trigger publication, so it remains gated along with merge and deployment.

The next proposed action is **an isolated local release commit only**, containing the reviewed frozen source. It must exclude the concurrent challenge work. Do not use `git add .` in the shared editing workspace. Confirm HEAD/index state and use an isolated checkout; the developer worktree location is `C:\Users\trigg\.codex\worktrees\p08-release\adamj-link` if that action is approved. Proposed subject: **Integrate accepted homepage B and shared site shell**.

## Deployment and rollback procedure — not executed

1. Record the actual last-known-good Cloudflare production deployment ID/URL and associated source SHA before changing production. Remote main and a local H02 archive are not proof of the deployed rollback target.
2. After explicit push/preview approval and verified configuration, build from the reviewed source. Validate a provider preview: all eight pages, themes, filters/deep links, galleries, opt-in motion, mobile layouts, cache/CSP/font behaviour and real data. A real contact test requires separate explicit permission to send a message.
3. Complete or explicitly review the pending spoken screen-reader, physical-device/backgrounding and real-player checks. Do not silently relabel pending items as passed.
4. Obtain approval for the exact final source/candidate and production promotion/merge. Preserve existing KV, mail settings, secrets and workflows.
5. Verify the live homepage, Projects, resources, APIs and headers after promotion. The existing policy permits one-hour browser caching; inspect revalidation and approve any required purge separately. `_headers` applies to static responses, not Function-generated responses. [Header behaviour](https://developers.cloudflare.com/pages/configuration/headers/)
6. If the release fails, restore the recorded last-known-good provider deployment through the approved rollback action, then recheck the domain and APIs. No destructive Git reset, secret rotation or KV deletion is part of rollback.

**H02 is accepted. P08 local preparation does not authorise a commit, push, merge, deployment or test email.** The roadmap's explicit action gates remain in force.
