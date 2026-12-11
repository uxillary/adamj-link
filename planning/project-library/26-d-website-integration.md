# D — actual Projects page integration

11 December 2026 · `redesign/project-library` · local implementation authorised; no commit, push or deployment.

The owner accepted refined D and explicitly requested implementing it on the actual Projects page while preserving archived alternatives. The working website now uses D at **http://127.0.0.1:43818/projects**. Start with `node scripts/serve-preview.mjs --port 43818`. The independent accepted prototype remains unchanged on port 43807.

- Added the featured showcase, manual previous/next project selection and six-cover desktop shelf. Established projects keep four columns; Workshop covers remain 108/98/82px maximum, with three columns on mobile.
- Integrated the accepted flagship summaries and nine current app views, with compact screenshot controls above each image. Ember telemetry, Elma repository fixtures and ClipSift detail crops retain explicit captions. Existing source links, release states and all cover/motion records are preserved.
- Reused the shared gallery/viewer and artwork controller. Play remains explicit, reduced motion stays static, and the selected character can animate in the featured portrait. Full-screen viewing suspends/resumes playback. Direct project routes, inline lower-tier details, search/category/collection filters, native Back and focus restoration remain available.
- Rendered the initial FSTP showcase as HTML, including real image links and thumbnails. The shelf position is identical before and after enhancement. All twenty static project summaries remain available without JavaScript.
- Kept library-specific concise copy on the canonical project record without changing the homepage's accepted summaries. Homepage, shared shell and all other existing HTML/CSS remain unchanged.

## Verification

**288/288 browser checks passed:** 244 responsive/interaction/accessibility checks plus 44 final checks. Tested 1440, 1024 and 390px, both themes, all six featured galleries, all twenty direct detail routes, compact 44px controls, image decoding/proportions, failure recovery, fullscreen/Escape, filtering, keyboard/touch, Back/focus, static fallback and character playback. Axe reported no WCAG A/AA violations in the tested library surface. Full-page and selected-state evidence is in `.local/project-library/d-implementation/evidence/`.

Project generation, homepage generation and shared-shell freshness checks pass. `git diff --check` passes. The initial shelf position before/after enhancement measured 1230.34375px in the desktop check. These are local automated-browser results; no deployed-site or native app release qualification is implied.

## Rollback and publication

- The complete pre-integration website inputs/assets are saved in `.local/project-library/d-implementation/before-d-website.zip`, with exact hashes in `baseline.json`. For a scoped rollback, restore only the files listed by `preservation-validation.json`, remove the newly added `styles/projects-featured.css` and the three new `current-preview/` media directories, then regenerate/check the library. Review any subsequent edits before restoring; do not overwrite unrelated work.
- Existing B and B/C/D1 archives remain byte-for-byte intact (109 and 159 checked files). The accepted refined D prototype also remains intact (155 checked files). All twenty cover and motion records and all pre-existing public media retain their original values/bytes. Git HEAD is unchanged.
- Nine current app captures remain explicitly **on publication hold**. The website builder supports local review; the release builder refuses to package held media. Publication requires a deliberate clearance review. No new release candidate was created; any older P08 candidate predates D and does not represent this implementation.

The local page is ready for owner visual review. No commits, pushes, merges or deployments were performed.
