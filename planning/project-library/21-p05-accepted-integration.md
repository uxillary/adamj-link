# P05 — Accepted motion integration and Ember core correction

10 December 2026 · `redesign/project-library` · **Owner accepted; integrated locally.**

The owner approved the animations, allowed retaining all options or random playback, and pointed out Ember's misplaced core. This pass corrects that registration and integrates the approved Elma/Ember motion into the existing Project Library. P06, homepage redesign, other characters and publication are outside this work.

## Review and behaviour

- **Integrated library:** http://127.0.0.1:43807/projects
- **Retained comparison:** http://127.0.0.1:43808/ — Static/Gentle/Living/Expressive, now using the corrected Ember composition.

Living/Idle remains the starting presentation. The artwork controls retain Static, Gentle, Living, Expressive and Random, with Elma Idle/Working/Random choices. Settings and the explicit pause preference persist under `aj_artwork_preferences`, separately from the existing theme setting. Random chooses an approved treatment and available clip on fresh activation; it never changes native timing or rerolls during pause/resume, offscreen suspension or responsive layout refresh. Manual choices remain available at any time.

Mouse hover is temporary. Explicit project selection takes ownership; keyboard/touch selection uses the same path. Only one registered character plays. A floating pause/resume utility stays accessible while browsing, alongside the existing scroll/theme utilities. Settings also accompany the existing dedicated project view. Closing, filtering, changing projects or leaving that view stops/disposes the relevant scene. Reduced motion and failure retain a complete current static poster.

## Ember registration correction

The dark core-shaped region in the owner's screenshot was the original Foundry socket. The earlier P02 composition had alpha-trimmed the lit-core layer and placed it independently at `(473,564)`, leaving the socket empty and the lit core floating above/left. This error was inherited by the first motion prototype; reproducing the accepted composite exactly did not make its scene registration correct.

The corrected layer now uses the **entire native 320×144 crystal canvas**, the same 3× integer scaling and the same `(-155,440)` translation as the Foundry architecture. Its visible source bounds therefore register at `(541,635)` in the 600×900 capsule. This is the native socket location, with the same right-edge crop as the room. The corresponding local glow moves by `(68,71)`; Squish's separate warmth, character size/position/timing, typography and all other scene layers are preserved.

The correction applies to both animation layers and new versioned `300-core-r2.webp` / `600-core-r2.webp` posters. Static mode, no-JavaScript browsing, reduced motion and failed animation loading therefore all show the seated core. The old public posters, original P02 layers and the pre-correction P05 comparison/recipe remain preserved; nothing was painted over, regenerated or replaced in the source project.

## Implementation and shared media

`data/projects.json` now owns two `media.motion` objects marked `owner-accepted`. Eighteen other projects remain `null`. The generator validates that motion is accepted and that every explicit public media path exists; private comparison configurations are never consumed directly by production generation.

Sixteen selected lossless files are copied to the two projects' `motion/` directories: **403,200 bytes** total after the bounded core/glow correction. Elma idle remains 140,184 bytes, optional working 86,836 bytes, and Ember is 176,180 bytes. The two corrected static posters add 27,990 / 82,264 bytes. Each copied motion derivative matches its recorded hash. Source originals remain read-only and unchanged; local repository files are prepared for review, not deployed.

`scripts/project-artwork.js` is page-specific selection/settings wiring around the existing shared `LivingArtworkController`. The player adds optional activation-policy hooks and per-surface disposal; it remains independent of library metadata/UI and reusable by a future homepage. Layer/sprite assets are still lazy and share decoded sources across treatments/views. No separate per-character engine, dependency or constant randomisation timer is introduced.

## Verification

**85/85 integration browser checks pass** at 1440, 1024, 390 and 320px. Coverage includes zero initial animation requests, exactly two approved shelf surfaces, retained options, corrected static/motion core paths, one active character, stable reflow, persistent pause, Random stability through pause/resume and resizing, authentic working selection, dedicated-view sharing and disposal, Static mode, search/filter/reset, all twenty decoded posters, themes, preference persistence, cold reduced motion, no-JavaScript browsing and failed-motion fallback using the corrected poster. No integration JavaScript errors were recorded.

The original shared-player [92-check prototype evidence](19-p05-living-artwork.md) covers source timing, visibility suspension, transactional failure and loading races. The final core was visually inspected as a full master and in an actual integrated browser capture; the glowing crystal now occupies the socket rather than appearing beside an empty silhouette. Updated desktop/mobile captures are ignored under `.local/project-library/p05/`.

All **42 pre-existing public project assets** retain their hashes. The homepage, shared theme/main scripts, global CSS, existing secondary-page HTML, source repositories and Automated workflows remain unchanged. Original accepted compositions are retained for provenance; the current Ember display is the owner's explicit correction. Syntax, generated-page freshness and whitespace checks pass.

Physical-device/background-tab energy behaviour and assistive-technology review remain later checks, as documented in the prototype report. No commit, push, merge or deployment was performed. P06 has not started.
