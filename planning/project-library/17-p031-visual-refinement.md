# P03.1 — Project Library visual refinement and comparison

10 December 2026 · `redesign/project-library` · **Option B selected; original A archived; P04 not started**.

The owner likes the existing P03 prototype as it is and accepts its overall direction. This pass creates a separate refinement for comparison. The original P03 prototype is preserved byte-for-byte, as are all twenty accepted capsule compositions and their independent P02 layers. Neither version has been integrated into the production website.

## Owner selection

The owner selected **B — P03.1 refined** on 10 December 2026 and requested archiving A. B is the active local design at http://127.0.0.1:43805/. All 95 original P03 files, including screenshots and review records, were moved unchanged to `.local/project-library/archive/p03-original/`. The archived original remains accessible at http://127.0.0.1:43805/archive/original/. The comparison page is now labelled design history. The old `/original/` path redirects to the archive. P04 has not started.

## Historical comparison

- **Comparison:** http://127.0.0.1:43805/compare.html — complete-page A/B screenshots at desktop, tablet and mobile sizes, with links into both working prototypes.
- **A — original P03:** http://127.0.0.1:43805/archive/original/ — the archived prototype.
- **B — refined P03.1:** http://127.0.0.1:43805/ — the focused refinement.

The comparison server is loopback-only. It serves explicit allowlists for the two self-contained preview directories, not the repository or private review root. Restart with `.local/project-library/p031/serve.py` if needed. The refinement files, source recheck records and validation evidence are under `.local/project-library/p031/`; only its `preview/` directory and the archived original `archive/p03-original/preview/` directory are served.

## What changed in B

| Area | Refinement |
| --- | --- |
| Capsule presentation | Muted per-project ambient light outside the cover, refined shadows, a restrained three-pixel hover lift and a light edge. The image itself is never zoomed, recoloured or cropped. |
| Selection | A small check indicator and project-colour accent identify the selected cover. `aria-expanded` and visible focus remain. Pointer/touch selection keeps the invoking cover anchored when the previous panel moves; keyboard selection moves focus into the detail region. Escape/Close restores the invoking control. |
| Flagships | Three columns at desktop/tablet, two at mobile. At 1440px, each flagship pairs its portrait with a concise caption, purpose line and exploration cue. At 1024px, captions sit below portraits. A retains its original six-across 1440px shelf and three-column tablet layout. |
| Established collection | Four columns remain at desktop/tablet, two at mobile. Cover width is controlled, with aligned captions and tighter spacing. |
| Rhythm | Smaller introduction/section gaps, a consistent heading hierarchy, aligned counts and quieter section transitions. The separate six-project Workshop and expandable legacy archive remain. |
| Detail surface | A soft project-colour tint, concise purpose, up to four key technology labels, stronger primary action, secondary destinations and a refined 44px close control. Full technology data remains available in the dedicated view. |
| Supporting visuals | Pro and ClipSift use their already selected authentic brand symbols, copied unchanged from P02 exports. No uncleared screenshot or private creator material is included. |
| Future animation | Static `data-character`, `data-motion` and cover-stage styling hooks are present for Ember and Elma. No animation engine, timers, replacement sprite imagery or layer downloads were added. |

Both versions retain the accepted covers, “Independent by design.”, the four-column established collection, separate Workshop, understated dark environment, search/category controls, light theme, archive and dedicated project-view comparison.

## Metadata refresh

Current GitHub release records confirm [Goblin v0.2.0](https://github.com/uxillary/maintenance-goblin/releases/tag/v0.2.0), [Font Size Tweak Free v1.1.0](https://github.com/uxillary/font-size-tweak/releases/tag/v1.1.0) and [ClipSift v0.1.0 Alpha](https://github.com/uxillary/clipsift/releases/tag/v0.1.0). Those status labels remain accurate. B promotes relevant release destinations ahead of source links; ZenPlay's primary action is “Play ZenPlay”. ClipSift links to its specific alpha release record rather than initiating a large file download.

Pro's current local commercial activation record supersedes the earlier “In development” label. B now uses **Commercial edition**, without introducing price, stock or transaction claims. Public page checks confirm the canonical `fontsizetweak.pro` destinations; the older Pages origin redirects there. No checkout or purchase was exercised. A intentionally retains its original snapshot data for an honest preserved comparison; use the refreshed metadata whichever layout is ultimately selected.

Current local documentation for Pro, ZenPlay, Ember, Greg and Pure Scottish was reviewed read-only. The approved “Gregg AI” collection identity is retained despite the source README now using “Greg”; any public naming change remains an owner decision. Concurrent source work in ZenPlay, Greg and Pure Scottish was recorded privately. This task did not write to those repositories or substitute newer art.

All **25 checked public destinations** responded successfully, including the current Pro pages and their redirects. An HTTP response verifies the destination, not native application behaviour or successful download/purchase flows. Private source links remain absent.

## Visual evidence and validation

Full-page evidence is under `.local/project-library/p031/screenshots/`:

- `<desktop|tablet|mobile>-original.png` — A, captured during this comparison.
- `<desktop|tablet|mobile>-dark.png` — B with initial Pro selection.
- `<desktop|tablet|mobile>-unselected.png`, `-selection.png`, `-light.png`, `-detail-view.png` — B's additional states.
- `desktop-hover.png` — the restrained hover treatment.

The comparison page uses complete-page JPEG pairs under its `comparisons/` directory. Desktop and tablet dark states, mobile light state, and selected/unselected interactions were visually inspected across the complete pages. Selected/unselected captures and browser interaction checks cover all three viewports.

| Width | A initial page height | B initial page height | Difference |
| --- | --- | --- | --- |
| 1440 desktop | 3,402px | 3,302px | 100px shorter |
| 1024 tablet | 4,413px | 4,127px | 286px shorter |
| 390 mobile | 4,982px | 4,888px | 94px shorter |

These captures use the same viewport, dark theme and initial Pro selection. Coarse-pointer tablet controls add approximately four pixels to B's detail surface to keep touch targets comfortable.

**72/72 responsive browser checks**, **28/28 refinement/interaction checks** and **466/466 preservation checks** pass. Coverage includes all twenty entries, 6/8/6 groups, column counts, decoded images, natural 2:3 proportions, overflow, filtering/search/reset, pointer anchoring, keyboard selection/return focus, touch selection/closing, project-view navigation, light theme, reduced motion, named image fallback, authentic supporting visuals and working comparison controls. The original prototype's 66 files, all existing cover/layer sets and 107 tracked non-planning website files retain their hashes. No script or console errors remain in the tested browsing flows.

There are no new dependencies or external runtime requests. B reuses the same sixty composite WebPs and existing Inter font. Its two supporting WebPs add **15,974 bytes total**, loaded only when relevant details open. Initial local image loading measured approximately 437 KB on desktop, 297 KB on touch tablet and 171 KB on mobile; these are local observations at device pixel ratio 1, not field performance results. Comparison screenshots are loaded by the separate comparison page, not the project library.

## Choice, remaining issues and implementation recommendation

A keeps the strongest all-art desktop shelf. B offers more project context alongside each flagship and a more integrated detail surface. Compare the working pages rather than selecting from a single isolated card. The owner has now selected B; A remains archived for reference.

The project-colour selection, anchored pointer behaviour and compact detail metadata can be carried into either chosen layout. For P04, retain a single public-safe project data source, the existing 300/600-pixel cover recommendation and optional two-symbol detail package. Keep the current source/provenance separation and static character fallback.

Remaining work is the visual choice between A's desktop shelf and B's caption-led three-column treatment, final naming/grouping for 404cache and Hex Labs/Hex2, the Gregg/Greg naming decision, and selection of any genuine later detail screenshots. Screen-reader review, broader zoom/reflow checks, high-density devices and field performance remain later validation gates. This pass does not claim a full accessibility audit.

No production website or source repository edits, commits, pushes, merges or deployments were performed. P04 remains unauthorised. The owner selected B. Stop before P04 implementation.
