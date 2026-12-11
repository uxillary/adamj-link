# Homepage refinement — stats, compact writing and visual GitHub activity

11 December 2026 · **Local review; acceptance pending. No commit, push, merge or deployment.**

The owner asked to restore the stats-led homepage, keep projects on Projects, remove Writing from navigation and shorten the blog. They then requested a more visual GitHub activity section, followed by a calmer presentation that is easier to understand without technical knowledge. These directions supersede H02’s project-led composition, while retaining its typography, theme and shell.

## Current review

[Homepage](http://127.0.0.1:43817/) · [Activity](http://127.0.0.1:43817/#activity) · [Projects](http://127.0.0.1:43817/projects)

- All seven established metrics are visible beside/below the introduction; the activity section is expanded.
- Project showcases, covers, book panel and homepage motion are removed; their canonical content/artwork remains in the library. Writing is removed from all eight shared headers.
- The blog is two title/date rows, without excerpts. It measures 261px tall on desktop/tablet and 283px on phone widths.
- Activity uses a small update/project summary, a restrained latest-update card and eight simple earlier-update rows. Outline icons, plain labels such as “Updated code”, readable relative dates and a short GitHub explanation make the first view understandable without developer knowledge.
- The prominent repository chart and large code-change numbers are removed from the main view. The same per-project counts, languages, exact additions/deletions/files and commit references remain in a single native “Activity breakdown & code details” disclosure, with a plain explanation of the figures. All nine genuine destinations remain directly visible.
- The summary explicitly represents the latest nine public updates, with snapshot date; it makes no 24-hour or complete GitHub-history claim. No new API or contribution-calendar data was introduced.

[Desktop dark](evidence/stats/calm-1440-dark.png) · [Desktop light](evidence/stats/calm-1440-light.png) · [Mobile dark](evidence/stats/calm-390-dark.png) · [Mobile light](evidence/stats/calm-390-light.png)

## Verification

Eight Edge layouts (1440, 820, 390 and 320px; dark/light) have no horizontal overflow or JavaScript errors. Sixteen axe scans, with the breakdown closed and open in every layout, report no WCAG A/AA/2.1AA violations. Keyboard Enter opens and closes the disclosure in all eight cases; each exposes all nine metadata entries. All seven metrics hydrate, two posts render, all nine activity links remain, and no project media/player/component requests occur. These are automated scans, not spoken screen-reader or physical-device tests.

Twenty-five focused checks pass: genuine feed destinations and metadata, sample counts, keyboard refresh/focus, touch emulation, failed initial/refresh loads, empty/malformed/sparse feeds, deduplication, safe text/URL rendering, real zeroes, reduced motion, original contact-challenge preservation and all eight navigation shells. Project Library main HTML matches the accepted baseline exactly. The catalogue, every public media file and all three Functions are unchanged. No message is sent by this local preview.

Activity refinement adds 5,326 uncompressed bytes to the stats revision, in the existing JS/CSS files only. No framework, chart library, image, dependency or extra request is introduced. Existing minute-scale relative-time updates skip hidden documents. No continuous animation or new animation loop runs.

All 188 packaged files and 419 local references pass the release audit, including all twenty projects. Current candidate: `be33282bd20a603ccbb4f2c1dcf4474e94f8e699408f2aa14195cb60eb8f89d1`; [manifest](../release/P08-stats-candidate-manifest.json). This candidate supersedes the old release commit proposal.

## Source and remaining boundaries

The current review source is isolated at `.local/release/p08/source-approved/`; package `.local/release/p08/source-approved/.local/release/activity-calm-v2/`. This preserves the owner’s explicit choice to keep H02’s approved challenge and avoids overwriting contact-verification edits by another chat in the shared workspace. The original H02 package, prior stats candidate and H01/P05 comparison sources remain intact.

Revised homepage instructions are in that export’s `docs/design-system.md`. Generator checks, shell synchronisation and packaging run from the isolated export. The previous 88-path commit inventory is superseded and must be regenerated after visual acceptance; it must never stage the shared workspace wholesale.

Pending: owner visual acceptance of this revision; genuine spoken screen-reader and physical-device/backgrounding checks; Cloudflare configuration, deployed services/performance and exact release approval. The feed’s rounded relative timestamps cannot support a precise daily contribution chart. No homepage redesign extends into Project Library content or the other pages’ main regions.
