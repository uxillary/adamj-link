# Project Library — P01 discovery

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

P01 discovery outputs are prepared for owner review. Asset/publication approval and all later milestones remain pending.

## Concurrent source changes

Other work changed Font Size Tweak Pro, ZenPlay and Pure Scottish during discovery. P01 made no writes in those repositories. Their original/final states are recorded separately; no reset or restoration was attempted. The Pro historical media now resolve through the preserved four-pane archive, approved orbital sources are pinned remotely, and the Sudoku review image was refreshed to the newer local ZP05B capture. ZenPlay's latest Sudoku/Word Search work still awaits owner visual acceptance. Recheck source deltas when beginning P02 rather than assuming this inventory freezes other active projects.
