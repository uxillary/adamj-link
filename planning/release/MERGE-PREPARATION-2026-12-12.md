# Merge preparation — 12 December 2026

Prepared locally on `redesign/project-library`. No files were staged, no commit or merge was created, and nothing was pushed or deployed. This record supersedes the earlier P08 candidate and commit-scope proposals for the current release review; those historical records and prototype archives remain intact.

## Release authorisation

The owner subsequently explicitly authorised rechecking main, committing the reviewed scope, merging, pushing and publishing, followed by live checks. Retain the archived versions and existing production mail setup. Preview email testing remains skipped; no test email is authorised. The preparation-only restrictions below record the earlier state and are superseded by this authorisation. Remote main was rechecked immediately before release and remains `3a3f7b0a5915f48fb70f4e268b3a227544d85700`. Execution results are recorded separately after publication.

## Accepted scope

- Keep the reviewed homepage: typographic Explore projects gateway, visible three-plus-four statistics, expandable public activity, compact building and ClipSift sections, original bookshelf image and the accepted footer.
- Keep selected Project Library D, including the compact mobile featured layout and the matching angled hover/selection markers. Desktop presentation is preserved.
- Keep BLACKVEIN and the refreshed project descriptions. Astro Genesis is a compact, permanently shelved archive entry. 4TTP is excluded.
- Keep the newer public activity feed from `main` without replacing the accepted activity-section design.
- All prior approved artwork and archived prototype versions remain available. This preparation changes approval metadata, not the reviewed image compositions.

## Main reconciliation

- Local base commit: `6840015c1ea7fa910ca132c20ea71583dae4c457`.
- Reviewed `main` commit: `3a3f7b0a5915f48fb70f4e268b3a227544d85700` (`chore: update contributions feed`).
- Remote comparison: the redesign branch has seven commits absent from main; main has one additional commit, changing only `public/contributions.json`.
- The working copy of that file now exactly matches main's blob `f9199e32a2fec2d4fb76e0d3acc74bd3cad8bfe0`, including its original byte representation. Snapshot: `2026-12-11T05:16:37.590Z`, nine public updates.
- Git history is intentionally unreconciled until a merge is authorised. The newer main content is already preserved in the reviewed working files. Recheck main before executing a future merge.

## Owner publication clearance

The owner explicitly approved these twelve reviewed assets for the planned public release on 12 December 2026. Their provenance now records `publication: owner-approved` and `publicationApprovedAt: 2026-12-12`. This clearance does not authorise a commit, push, merge or deployment.

| Project | Cleared assets |
| --- | --- |
| Ember | Session overview, Ready to begin, Session statistics |
| AIIDE / Elma | Local workspace, Project explorer, Read-only file view |
| ClipSift | Scan workspace, Scan configuration, Evidence workspace |
| Virtual Stock Market | 404cache-inspired capsule cover |
| BLACKVEIN | Current versioned capsule cover |
| Astro Genesis | Approved orbital bioscience capsule cover |

Original capture provenance, responsive derivatives and image hashes remain intact. The gallery validator accepts explicitly dated owner-approved captures as well as local held captures. The release guard also checks archive provenance manifests, so archive artwork cannot silently bypass a publication hold.

## Fresh local release candidate

- Candidate SHA-256: `9283dd09be2e57521a9b31186684376456e56e1d09952c3478fe4bcfc93711c5`.
- [Local manifest](../../.local/release/p08/candidate-9283dd09be2e5752/release-manifest.json).
- Static package: `.local/release/p08/candidate-9283dd09be2e5752/assets`.
- 234 static files and four Functions; 49,293,444 bytes total, including preserved legacy media.
- 238 file hashes and 519 static references verified; 21 active projects remain in the 6/8/7 collections. Astro Genesis remains an archive entry outside those counts.
- No private source directories, planning files, templates, prototype archives or local evidence are included in the static package.
- Cloudflare build command: `node scripts/build-release.mjs --out dist`. Static build output: `dist/assets`. Keep root `functions/` for the normal Pages Functions build.

The package is a local review artifact. It has not been uploaded or promoted.

## Verification

- Homepage, shared secondary shell and Project Library generator checks pass.
- Release build and reference/hash audit pass.
- All 17 contact/protection tests pass with simulated providers; no real email was sent.
- The four packaged Functions compile with existing pinned Wrangler 4.173.1. Routes are `/api/contact`, `/api/contact-config`, `/api/views` and `/api/infinite-curios-latest`. Compilation uses a local compatibility date; provider settings are unchanged.
- The newer feed renders in the accepted mobile activity design: three primary statistics, four secondary statistics, expandable recent activity and no horizontal overflow.
- The accepted mobile verification remains applicable: 320/390/430px, touch filters/search/details/gallery/archive, autoplay/pause and light theme. Mobile featured cards are 16–19% shorter, with unchanged measured desktop geometry. This is browser emulation, not a physical-device or Safari acceptance claim.
- `git diff --check` passes. The index remains empty and HEAD stays at the local base commit above.

## Proposed commit and next actions

Proposed commit title: **Refine homepage and project library for release**.

The exact changed-path inventory and source hashes are stored locally at `.local/release/p08/merge-scope-2026-12-12.json`. Stage only that reviewed scope after owner authorisation; do not use blanket staging in the shared workspace. The eventual branch merge also includes the seven existing redesign commits.

The subsequent [Cloudflare audit and authorised setup](CLOUDFLARE-READINESS-2026-12-12.md) verified the project, production bindings and rollback baseline. With the owner's approval, the build command/output and Node version are now configured, and preview has isolated KV storage, contact addresses and Turnstile credentials. The owner chose to skip preview email testing and retain the working live mail setup. Preview `RESEND_API_KEY` is intentionally absent, with no additional key required and no merge blocker from that omission. Auto-deploy remains enabled for main and every preview branch, so a future push triggers publication. No deployment was requested and the recorded deployment IDs are unchanged.

The final read-only recheck at 03:30 GMT on 12 December confirms remote main is unchanged, the newer feed remains preserved, production binding names are complete and both deployed versions are unchanged. Recheck remote main again at the actual merge. No additional implementation or configuration blocker was identified; explicit authorisation is still required for committing, merging, pushing or deploying.

When publication is separately authorised, perform a brief live smoke check of homepage/Projects, counters, YouTube playback and contact-form availability, including a physical phone if available. Preview email testing is deliberately skipped; a real delivery test is optional and still requires permission to send a message. Provider runtime checks, physical-device acceptance and spoken screen-reader checks have not been claimed as passed by the existing local verification.
