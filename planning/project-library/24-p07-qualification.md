# P07 — Final polish and qualification

11 December 2026 · `redesign/project-library` · **OWNER ACCEPTED — H01 explicitly authorised, 11 December 2026.**

P06 is explicitly accepted in the owner's P07 brief. That acceptance includes the latest transparent collection/search controls and a single floating Play/Pause control, starting on Play. The complete accepted working tree, including uncommitted P06 files, was archived before this stage in ignored `.local/project-library/p07/accepted-p06.zip`. No commit, push, merge or deployment was performed.

## Review links and visual evidence

- [Current library](http://127.0.0.1:43807/projects) · [Accepted P06 baseline](http://127.0.0.1:43810/projects)
- [Pro details/gallery](http://127.0.0.1:43807/projects#project/font-size-tweak-pro) · [ZenPlay gallery](http://127.0.0.1:43807/projects#project/zenplay)
- [Desktop dark](evidence/p07/desktop-dark.webp) · [Desktop light](evidence/p07/desktop-light.webp)
- [Tablet dark](evidence/p07/tablet-dark.webp) · [Tablet light](evidence/p07/tablet-light.webp)
- [Mobile dark](evidence/p07/mobile-dark.webp) · [Mobile light](evidence/p07/mobile-light.webp)
- [Desktop gallery](evidence/p07/detail-desktop-dark.webp) · [Mobile gallery](evidence/p07/detail-mobile-light.webp)

These are automated Edge captures inspected visually by the assistant, not physical-device or human-operated browser sessions. Reduced motion and fully decoded covers provide deterministic complete-page evidence; performance measurements use normal loading. Additional native-zoom, full-size-dialog and interaction evidence remains ignored under `.local/project-library/p07/`.

## Focused changes

- Corrected the Projects light-theme header background and footer kicker contrast using existing theme tokens. Header/navigation/footer markup and controllers remain shared. These CSS adjustments are opt-in to the Projects page; the homepage and secondary pages are unchanged.
- Strengthened Projects shell focus indicators and standalone link targets. Compact focused controls scroll clear of the fixed utilities at high zoom. Native gallery controls wrap cleanly, with wrapped arrows aligned right.
- Made the utility stack a named region and technology chips actual list items. Added one atomic gallery image announcement and named failure announcements, with self-contained visually hidden CSS. These are programmatic semantics; genuine spoken output remains an owner check.
- Replaced the header's 1.38 MB, 1024px PNG delivery with 64/128px lossless WebP display derivatives of the same public mark. The original PNG is unchanged; the homepage still uses its existing resource. New files are 1,318 / 3,164 bytes under `public/brand/`, sized for the 32px header mark through DPR 4. No capsule or character art was regenerated.
- Reserved the filter bar's space before deferred enhancement, eliminating the main initial layout jump. The small head bootstrap sets a page-only class; reserved controls remain invisible until enhancement completes. Without JavaScript, controls remain hidden and all twenty static summaries work. The page body is never hidden to mask layout shifts.
- Full-size gallery navigation now loads the full image without downloading an unseen stage variant. The visible stage catches up once on close. Explicit retry still recovers a failed stage image; the shared artwork player still recovers failed motion on later Play.

All 95 pre-existing Project Library media files, project descriptions/media configuration, global theme/CSS, shared motion engine, homepage/secondary HTML, backend handlers and Automated workflows retain their P06 hashes. Approved layouts, covers, core registration, timing, lighting, manual/Random configurations and independent enable switches are preserved.

## Measured performance

Paired cold runs in real headless Edge, viewport 1440×960 or 390×960, DPR 1. CDP network completion sizes include cross-origin resources that ordinary Resource Timing may report as zero. Figures are HTTP transfer samples, not production field metrics or a mobile-network simulation.

| Measurement | Accepted P06 | P07 |
| --- | ---: | ---: |
| Desktop cold transfer | 2,220,989 B | 846,753 B (−61.9%) |
| Mobile cold transfer | 2,171,372 B | 797,125 B (−63.3%) |
| Desktop non-input layout shift | 0.1420 | 0.0189 |
| Mobile non-input layout shift | 0.3361 | 0.0027 |

The largest saving is the authentic header mark's display-sized delivery. Native browser lazy loading requested 15 covers on desktop and 11 on mobile in the measured fast-local scenario; remaining covers stayed lazy. DPR 1/2 delivery was checked against rendered dimensions and the existing 300/600px variants. Initial gallery and animation downloads remain **zero**.

Opening Pro's gallery loaded 47,444 B of stage/thumbnails. Full-size Home and Fine tune loaded 94,172 B and 62,962 B on intent. The unseen Fine tune stage was absent during modal navigation and loaded only when needed after closing. A selected Ember scene loaded 176,180 B of accepted motion media. No media quality was reduced.

A local mirror exercised the unchanged `_headers` policy, gzip delivery and validators. CDP measured approximately 685 KB desktop / 632 KB mobile on cold mirror visits, and zero transferred bytes on fresh-cache repeat visits. A conditional request returned 304. The mirror's gzip/ETag behaviour is a test fixture, not proof of Cloudflare edge behaviour for this unshipped revision. A read-only request to the currently deployed older page confirmed the declared one-hour revalidation policy. Final deployment/cache validation remains outstanding after deployment approval.

Three-second Ember samples recorded about 0.32 ms script work while playing and 0 ms paused, with zero layouts in both active/paused samples and an unchanged paused frame. Native offscreen and controlled hidden-document suspension pass. These are local samples; no battery, GPU-memory or low-end-device claim is made. Raw network, paint/LCP, cache, CLS and runtime results are retained in `performance.json` and `performance-comparison.json`. Font/CDN timing and FCP/LCP vary between runs.

## Accessibility, interaction and regression qualification

Testing used existing Playwright/Edge plus a pinned **axe-core 4.10.3** download confined to the ignored review tree. No production dependency or new framework was installed.

| Check | Result / limits |
| --- | --- |
| Automated WCAG/best-practice scan | Zero violations in eight combinations: collection, Pro detail, no-gallery workshop detail and full-size dialog, dark/light. Contrast checks over artwork/gradients remain scanner “incomplete” items, not automatic passes. |
| Project accent/action contrast | All twenty palettes checked against the actual light/dark surface endpoints; minimum calculated ratio **5.15:1** for action labels/accent text. Public artwork text is supported by adjacent HTML identity/status/captions; it is not certified by the scanner. |
| Gallery/discovery regression | 170 checks cover four widths, both themes, all twenty deep links, native proportions, layout reservation, dialog focus/close/Escape, missing images, one/no-image cases, static browsing and relevant-only media requests. |
| Current controls regression | 107 checks cover six widths, both themes, transparent aligned filtering, search, default Play, keyboard/touch toggling, selection/detail ownership, reload and reduced motion. |
| Motion lifecycle/fallbacks | Seven checks cover legacy Static preferences, native offscreen suspension, controlled document-hidden suspension, live reduced motion, no restart on preference restoration, failed-motion poster fallback and complete no-JavaScript browsing. |
| Additional semantics/recovery | 15 checks cover accessibility-tree roles/live regions, keyboard selection/Escape, archive access, failed-image retry, failed-animation retry, cache validators and withheld private preview paths. |
| Real browser zoom | 200% and 400%, both themes, collection/Pro/Goblin/workshop: sixteen combinations, no page/dialog horizontal overflow; search, focus containment and restoration pass. An isolated test-only extension used the [browser zoom API](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-setZoom), read back zoom 2/4 and observed 628/314 CSS-pixel layout widths in the same 1280px window. This is genuine browser zoom, not a viewport-only or CSS-scale substitute. |
| Zoomed keyboard traversal | 55 Tab stops per zoom level; no focused target fully covered by the header/utilities. The focused skip link's actual stacking order was checked. Small controls were adjusted to clear partial utility overlap. |


Screen-reader names, expanded states, live-region properties and dialog isolation were inspected through Chromium's accessibility tree. That is automated semantic verification. Windows Narrator is installed, but this session provides no observable screen-reader speech output; no genuine Narrator/NVDA/VoiceOver reading session was completed. Touch tests are emulated pointer/tap tests, not physical hardware.

## Site-wide regression verification

**28/28 existing-page comparisons pass:** homepage, About, Contact, Privacy, Terms, Site information and 404, desktop/mobile, dark/light. Computed styles and geometry match the accepted P06 baseline with external responses held consistent.

**15/15 functional checks pass:** theme persistence, real challenge UI, contact validation/retry/success, global-view/metric hydration, activity refresh and writing-feed rendering. Contact/API responses were intercepted locally: **no email or message was sent**. This verifies browser wiring, not live provider delivery. Existing public metric sources and archive destinations also responded successfully to read-only requests. No backend handler, source project repository or Automated workflow was modified.

## Catalogue and provenance

All twenty approved IDs and 6/8/6 tiers remain authoritative in `data/projects.json`. The generated page reproduces exactly and passes `--check`; canonical/legacy deep links and return behaviour remain intact. All 24 distinct project destinations and all four archive destinations responded 200 on 11 December. Published GitHub release metadata still confirms Goblin v0.2.0, Free v1.1.0 and ClipSift v0.1.0 as a prerelease; source-only Ember/AIIDE are not labelled public releases. HTTP success does not certify a purchase, download, installation or video playback.

P06 provenance/clearance qualifications stand. No held originals, private book/voice/CCTV material or experimental character files were published. The 95 preserved media files contain no EXIF/XMP blocks; the public catalogue contains no private source paths. The two new header derivatives come directly from the already-public `AJ-inverted.png`, with transparency retained. File hashes, source hash and export sizes are recorded locally in `header-mark.json`.

## Shared design-system readiness and H01

The shared tokens, capsule/detail styles, project metadata, gallery and `LivingArtworkController` are ready for a second consumer. No new page animation engine or competing theme system was introduced. [Design-system reuse instructions](../../docs/design-system.md) cover the remaining boundaries. The compile-time homepage-shell extraction is intentionally retained: H01 must regenerate Projects when changing that shell. Homepage “recently shipped” copy and unused `UPCOMING_PROJECTS` data are separate historical sources; reconcile them to approved catalogue IDs during H01, rather than silently merging different statuses now.

## Outstanding owner/manual acceptance

- [ ] Read collection, search results, selected details and gallery with Narrator/NVDA or VoiceOver. Confirm announcement timing, image context, native select behaviour, dialog isolation and return focus; the accessibility-tree checks do not replace this.
- [ ] On real phone/tablet hardware, tap filters/gallery/Play/Pause; rotate, background the browser, lock/unlock and return. Confirm suspended frames resume appropriately and explicit Pause/reduced motion are respected.
- [ ] Inspect the attached desktop/tablet/mobile and native zoom evidence on the owner's display; confirm optical balance, accent light, legibility and unchanged artwork at 200/400%.
- [ ] Before any later production release, verify deployed cache/CSP/font behaviour, slow-network loading and live contact delivery with an explicitly authorised test message. No production release or message is authorised by P07.

The owner subsequently answered **“Yes — accept P07 and proceed with H01”** on 11 December 2026, explicitly retaining the documented screen-reader, physical-device and deployed-service checks as pending. This satisfies the H01 entry gate; it does not mark the unchecked manual items above as passed. [H01 prototypes and review](../homepage/H01-prototypes.md) now await visual acceptance before H02.
