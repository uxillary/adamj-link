# Project Library — discovery, capsule art and design prototype

10 December 2026 · `redesign/project-library` · baseline `0a1baf7e9a` (local `main`, equal to the existing local `origin/main` tracking ref at start).

P00's 20 approved entries are fixed for this milestone. P01 establishes evidence and a visual review collection for a spacious, characterful personal software and creative library. It does not redesign the production website. No runtime files, existing catalogue entries, other repositories or automated infrastructure were changed. No commit, push, merge or deployment was performed.

## Review order

1. Open the local owner gallery described below, starting with the flagship overview.
2. Review [project identities and release qualifications](02-project-inventory.md).
3. Review [asset findings and flagship recommendations](04-asset-audit.md).
4. Resolve [owner decisions](08-owner-decisions.md) before authorising P02.

## Deliverables

| File | Purpose |
| --- | --- |
| [01-project-registry.json](01-project-registry.json) | Exactly 20 entries; IDs, tiers, descriptions, audiences, known links and qualified status |
| [02-project-inventory.md](02-project-inventory.md) | Human-readable evidence and repository mappings; legacy candidates kept separate |
| [03-asset-inventory.json](03-asset-inventory.json) | 98 shortlisted records, including five explicit missing-project records; no private source locations |
| [04-asset-audit.md](04-asset-audit.md) | Visual quality, provenance, approval boundaries and gaps |
| [05-media-system.md](05-media-system.md) | Proposed reusable media, motion, performance and Automated integration specifications |
| [06-design-direction.md](06-design-direction.md) | Image-led design principles derived from the actual material |
| [07-roadmap.md](07-roadmap.md) | P00–P08 milestones and acceptance gates |
| [08-owner-decisions.md](08-owner-decisions.md) | Decisions and outstanding evidence |

## Local review and private provenance

The ignored `.local/project-library/` directory holds the owner-only discovery material. Open `.local/project-library/review/index.html` **directly as a local file**. It provides all 20 project sections, a flagship overview, 20 individual contact sheets, labelled first-cell sprite previews, links to originals and an opt-in original Elma GIF. The contact sheets are comparisons of existing artwork; they are not capsule designs or redesigned product screens.

Do not upload, commit or publish that directory. It includes private and unfinished artwork. Do not serve the repository root while these files are present: a generic static server can expose ignored files. The gallery needs no server or installed dependencies.

Owner-only records:

- `project-registry-private.json`: exact repository mappings, local collection-relative locations and evidence documents.
- `repository-baseline.json` and `repository-final.json`: source checkout revisions, branches and worktree states before/after discovery.
- `remote-repositories.json`, `remote-snapshot.json`, `fst-orbital-snapshot.json`: visibility and remote source snapshots.
- `asset-scan.json`: 2,194 scoped local media metadata records after excluding an embedded Python distribution discovered during the scan.
- `shortlist-private.json`: complete source paths, SHA-256 hashes, dimensions, encoded frames, sprite geometry, approval classifications and visual observations for the 98 shortlist records.
- `remote/`, `remote-assets/`: selected authentic remote source evidence and media, stored only for this review.
- `remote-candidate-index.json`: 292 additional remote media/source candidates with tree/blob provenance, including videos and editable animation sources; these are not blanket visual approvals.
- `snapshot-assets/`: immutable byte copies for shortlisted review links, so concurrent source changes cannot silently alter the gallery.
- `validation.json`: final data, path, privacy and source-preservation checks.

The local scan covered relevant artwork/source/output directories and excluded dependencies, large build outputs, model/audio collections, credentials and secret-bearing files. It is a technical file inventory, not approval of every file. Remote trees supplement missing checkouts and newer development branches; only selected media were retrieved and visually reviewed.

## Key discoveries

- Approved Pro orbital branding was recovered from a newer remote branch; the local four-pane identity is superseded. Current Store placeholders are explicitly unsuitable.
- Ember's active Amberlit Foundry composition and validated Squish clips have explicit owner acceptance. Older v3 fallback art is preserved but is not the current scene.
- Elma is an authentic green pixel character with runtime strips, animated references and editable source. Generic AI imagery is unnecessary.
- The local `404cache` folder is the stock-market project, not the Infinite Curios publication. Hex Labs and HEX are distinct products despite the approved grouped entry.
- Offline Knowledge USB's remote Windows MVP is substantially newer than the local OfflineOracle placeholder. The latter is not a current versioned checkout.
- Automated already has eight successful captures relevant to the approved collection. Capture timestamps can be much older than the manifest timestamp.

P01 discovery informed the owner's authorised P02 work. The refined P02 direction is selective, bespoke cover art. See [P02 creative direction and all 20 concepts](09-p02-creative-direction.md) and the [six-cover manifest](10-p02-capsule-manifest.json).

Open `.local/project-library/p02/capsules/index.html` for the **complete 20-cover gallery**, with realistic thumbnail shelves and full-size previews. The owner accepted the original six flagship directions. Six requested R02 refinements are now shown, including revised Ember typography; all original art is preserved separately. Five unchanged current flagship directions retain acceptance; the remaining current covers await visual review. See [the six cover refinements and comparisons](13-p02-cover-refinements.md). See [the collection extension](12-p02-collection-extension.md) and [complete manifest](11-p02-expanded-collection.json).

The new comparison image is `.local/project-library/p02/collection-extension/comparison-new.jpg`; the original flagship comparison remains at `.local/project-library/p02/capsules/comparison.jpg`. No new AI artwork, production redesign or animation system was made. All full-size art, layers and private provenance remain ignored locally, and held source artwork stays excluded.

## Concurrent source changes

Other work changed Font Size Tweak Pro, ZenPlay and Pure Scottish during discovery. P01 made no writes in those repositories. Their original/final states are recorded separately; no reset or restoration was attempted. The Pro historical media now resolve through the preserved four-pane archive, approved orbital sources are pinned remotely, and the Sudoku review image was refreshed to the newer local ZP05B capture. ZenPlay's latest Sudoku/Word Search work still awaits owner visual acceptance. Recheck source deltas when beginning P02 rather than assuming this inventory freezes other active projects.

Latest cover variants: [R03 — carbon-fibre Hex Labs and kiss-mouth tease](14-p02-carbon-and-kiss-variants.md). Refresh the local gallery to see them; previous R02 art is linked beside the new covers.

## Current milestone — P03

All twenty P02 cover directions are now visually accepted. The [P03 high-fidelity prototype and validation report](15-p03-design-prototype.md) is ready for owner visual review at http://127.0.0.1:43804/. Self-contained files and full-page desktop/tablet/mobile captures are in `.local/project-library/p03/`. The [proposed public asset set](16-p03-proposed-assets.json) is planning only. Earlier review-state statements above are historical; cover originals and source holds remain preserved, and publication is not authorised. Production website files remain unchanged.

## Current review — P03.1 alongside P03

The owner accepts the P03 overall direction and wants to compare a focused refinement before choosing. [P03.1 delivery and evidence](17-p031-visual-refinement.md) preserves the original prototype as A and adds B separately. Open http://127.0.0.1:43805/compare.html for complete-page desktop/tablet/mobile comparisons and both working versions. Production integration remains unauthorised.

## Selected design — option B

The owner selected **B — refined P03.1** on 10 December 2026. The active local design is http://127.0.0.1:43805/. The original P03 files and screenshots are archived unchanged at `.local/project-library/archive/p03-original/`; view them through http://127.0.0.1:43805/archive/original/. The comparison page now serves as design history. [Selection and archive details](17-p031-visual-refinement.md#owner-selection).

## P04 — owner accepted

The owner explicitly accepted the integrated library and shared foundations in the P05 brief. [P04 integration and verification](18-p04-shared-design-system.md) describes the shared tokens/components, static catalogue, approved public derivatives and regression checks. The integrated site remains at http://127.0.0.1:43807/projects. The [shared design-system document](../../docs/design-system.md) covers conventions and future homepage integration. Earlier milestone statements remain historical.

## P05 — accepted and integrated locally

Open **http://127.0.0.1:43807/projects** for the integrated library with accepted Elma/Ember animation, retained settings and Random mode. The owner requested correction of Ember's core; the same registered core is now used in static and animated views. [Acceptance, correction and integration checks](21-p05-accepted-integration.md) describe the final behaviour. The [original prototype report](19-p05-living-artwork.md) retains provenance/performance evidence, and [the shared player contract](../../docs/living-artwork.md) explains reuse. The comparison remains at http://127.0.0.1:43808/ with the corrected Ember art. Original source art is preserved. The homepage is unchanged; the later P06 work is recorded below. No commit, push, merge or deployment was performed.

## P05.1 — owner accepted

The owner confirmed “ok continue plz” after reviewing the integrated result and discussing its motion controls. [P05.1 verification](22-p051-living-artwork-integration.md) remains the accepted baseline. All character geometry, timing, treatments, manual/Random choices and independent enable switches are preserved.

## P06 — owner accepted

Owner refinements applied 11 December: the collection/search bar is aligned and transparent, the motion-settings toolbar is removed, and a single floating Play/Pause control starts on Play for every page visit. The catalogue, approved artwork and shared animation engine are preserved; 112 focused responsive/interaction/lifecycle checks pass. See the latest-owner-refinement section in the P06 report.

[P06 details, galleries and discovery](23-p06-details-galleries-discovery.md) records the refined inline/expanded details, shared gallery, selected public media, navigation and verification. Open http://127.0.0.1:43807/projects; compare the accepted P05.1 baseline at http://127.0.0.1:43809/projects and retained P05 motion environment at http://127.0.0.1:43808/. This acceptance gate was subsequently satisfied by the explicit P07 owner brief. No commit, push, merge or deployment is authorised.

## H02 — owner accepted

The owner accepted P07, then selected H01 B / Living Creative Hub and explicitly authorised H02 on 11 December. [The integrated homepage](http://127.0.0.1:43807/) now shares its accepted navigation/footer/utilities with [Projects](http://127.0.0.1:43807/projects) and secondary pages. The library composition/artwork and all seven non-home main HTML regions are preserved.

[H02 integration, evidence, results and limitations](../homepage/H02-integration.md) are ready for review. [H01 A/B/baseline comparison](http://127.0.0.1:43812/) remains isolated and preserved. The [P07 manual checklist](24-p07-qualification.md) still carries genuine screen-reader, physical-device and deployed-service items. **Stop for owner review before any controlled release.** No commits, pushes, merges or deployments are authorised.

## P08 — controlled release preparation

The owner accepted H02 and selected the original H02 challenge for this release. [P08 candidate, commit scope and rollback gates](../release/P08-release-readiness.md) exclude the concurrent verification redesign without overwriting it. The reviewed release preview is http://127.0.0.1:43817/. No commit, push, merge or deployment has been performed.

## Selected D — actual Projects page

The owner selected **D** on 11 December 2026 and subsequently explicitly authorised implementing it on the actual Projects page. [D website integration, verification and rollback](26-d-website-integration.md): http://127.0.0.1:43818/projects. The [independent refined prototype](25-selected-d-prototype-refinement.md) remains at port 43807; B/C/D1 archives are unchanged. The smaller Workshop shelf, featured galleries and compact controls are integrated locally. Commits, pushes and deployment remain unauthorised; current app captures retain publication holds.

The later [homepage hierarchy and artwork refinement](../homepage/H03-hierarchy-and-project-media.md) adds Blackvein to Workshop (21 projects total), replaces its homepage VSM slot and versions the VSM capsule using 404cache's source branding. Get Optimized's Projects capsule remains intact while the homepage restores the original book image. New art and existing screenshot publication holds remain in place; all prototypes and rollback snapshots are preserved.
