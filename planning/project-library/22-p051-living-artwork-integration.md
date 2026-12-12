# P05.1 — Living artwork integration verification

10 December 2026 · `redesign/project-library` · **OWNER ACCEPTED before P06.** The owner confirmed “ok continue plz” after the integrated review and motion-controls discussion. The verification below remains the P05.1 record; P06 retains its exact animation/media configuration.

## Approved selection and working preview

P05 prototype acceptance stands. The latest owner approval retained Static/Gentle/Living/Expressive/Random, Elma Idle/Working/Random, and the corrected Ember core registration. These exact resources, frame sequences, timings, intensities and positions are preserved. Living/Idle remains the recorded initial default; visitors' saved choices and pause state are retained. No new recommendation or creative redesign replaces those choices.

- Integrated site: **http://127.0.0.1:43807/projects**
- Preserved comparison: **http://127.0.0.1:43808/**

The two characters use the same `LivingArtworkController`; the page adapter owns selection/settings only. The other eighteen projects remain static. A future homepage can consume the same project ID, poster, accent, enabled/default settings and motion record; [practical reuse instructions](../../docs/living-artwork.md) require no second animation engine or duplicated assets.

## Reversibility and baseline preservation

Each authoritative motion record now has `enabled: true`, `defaultTreatment: "living"` and its existing `defaultClip: "idle"`. To disable either character, set only its `media.motion.enabled` to `false`, run `node scripts/build-project-library.mjs`, and refresh. Its complete current static presentation remains in both shelf and detail views. Leave the configuration intact; setting the flag back to `true` and regenerating restores the same accepted artwork. No file deletion or destructive Git operation is needed.

**21/21 isolated reversal checks pass.** They disable Ember, Elma and both together, verify no disabled-project media requests, ensure the other character still plays, preserve saved preferences/configuration, and test dedicated static views. With both disabled there are no orphan controls. Re-enabling reproduces the actual generated page byte-for-byte. These tests use a separate generated fixture and browser response override; the owner's working catalogue/preview is never temporarily disabled.

The committed P04 baseline `c5596754f9a990f943c205140f4390f63a3a2a14` is preserved in Git and an ignored local ZIP under `.local/project-library/p051/`. Its twenty static records and all forty-two original public project assets are verified. The accepted P05 comparison, earlier art and the explicit Ember correction remain preserved separately.

## Complete-page visual and interaction review

**85/85 integration checks** pass at 1440, 1024, 390 and 320px: project selection/detail navigation, filtering/search/reset, all twenty decoded posters, keyboard/touch, retained preferences, manual/Random options, stable Random choice through pause/resume/reflow, one active character, persistent pause, cold reduced motion, no-JavaScript fallback and failed-asset fallback.

**18/18 additional whole-page lifecycle/visual checks** pass. Complete desktop/tablet/mobile captures in both themes show an active cover alongside the other static art. Offscreen and controlled hidden-document states freeze playback and reveal the full poster; return resumes the retained environmental phase. Live reduced-motion changes restore static artwork without automatically restarting when the preference is restored. Decorative layers are revealed transactionally after decoding, so the complete poster remains underneath until the registered replacement is ready. No crossfade duplicates the character.

Desktop dark with active Ember and mobile light with Elma working were visually inspected across the complete page. Typography, framing, core placement and the other artwork remain coherent; no new crop, layer generation or scene redesign was performed. The existing single-player architecture and fixed 2:3 surfaces preserve layout and pointer/link behaviour.

## Assets and measured performance

All **60 existing public project files** retain their P05 hashes, including every original cover, both corrected Ember posters and all sixteen selected motion derivatives. No new media bytes or experimental assets were added in P05.1. Approved character geometry, layer contents, clip timings/sequences and treatment settings match the retained comparison. The generator now also verifies declared asset hashes and catalogue defaults.

A fresh full-page session measured **zero motion bytes before intent**, then exactly **16 optional requests / 403,200 response-body bytes** after both characters and Elma's optional working clip were requested. Response headers are additional. Elma idle is 140,184 bytes; working adds 86,836; Ember is 176,180. No duplicate optional resources were requested in that session. The default first character selection loads only its scene, not both characters or all artwork layers across the page.

Eight-second samples on the actual 1440×1000 Projects page:

| Scene/state | Visible frame changes | Browser task time | Script time |
| --- | ---: | ---: | ---: |
| Elma idle playing | 26 | 32.49ms | 2.69ms |
| Elma paused | 0 | 27.59ms | 0ms |
| Squish idle playing | 10 | 24.66ms | 1.06ms |
| Squish paused | 0 | 34.25ms | 0ms |

Squish deliberately holds frames from its authentic sequence, so frame changes are fewer than timer callbacks. Each sample included one browser layout update, with no repeated frame-driven layout. Whole-page script heap observations were roughly 7.3–15.8MB, including the existing site/CDN code; they exclude decoded image and GPU memory. These are local headless browser observations, not field energy/GPU or Core Web Vitals guarantees.

## Accessibility and existing-page regressions

Normal labelled controls remain keyboard/touch operable, with visible focus, pause/resume, useful static/no-JavaScript states and reduced-motion protection. Stages are decorative and cannot intercept capsule selection or project links. Announcements describe playback transitions rather than every sprite frame. Full screen-reader/contrast/zoom auditing remains P07 work; no accessibility-conformance claim is made here.

**28/28 existing-page comparisons pass:** homepage, About, Contact, Privacy, Terms, Site information and 404 at desktop/mobile widths in both themes match the pre-change baseline's key computed styles and geometry. External responses and challenge randomness were held identical. The homepage, shared theme/main scripts, global CSS and those secondary-page HTML files retain their hashes. Backend delivery was not exercised by these rendering checks.

## Remaining limitations and acceptance gate

Physical-device backgrounding, mobile energy/GPU behaviour and broader assistive-technology testing remain outstanding. Hidden-document handling is verified through the native visibility listener with a controlled hidden state in a real browser; the prior headless window-minimize experiment could not reproduce physical OS backgrounding.

The source project repositories and Automated workflows remain untouched. Syntax, generated-page/hash verification and whitespace checks pass. Evidence, isolated fixtures, measurements and complete-page captures stay ignored under `.local/project-library/p051/`. No dependencies were installed. No commit, push, merge or deployment was performed. **The P05.1 acceptance gate has since been satisfied by the owner; see the P06 report for the next gate.**
