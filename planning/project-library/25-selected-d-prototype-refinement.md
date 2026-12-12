# Selected D prototype — Workshop and featured refinements

11 December 2026 · `redesign/project-library` · **local prototype only; no website changes**.

The owner selected D, requested archiving B and C for fallback, and asked for much smaller Workshop cards plus stronger featured screenshots, content and information. FSTP was identified as the preferred featured treatment. This task preserves D1 and refines a separate D revision. It does not replace the currently integrated website or change its release candidate.

## Selected design and archives

- **Current selected D:** http://127.0.0.1:43807/
- **Archive gateway:** http://127.0.0.1:43807/archive.html
- Archived B reference: http://127.0.0.1:43806/b/
- Archived C: http://127.0.0.1:43806/c/
- Original D1 fallback: http://127.0.0.1:43806/d/

The active files are in `.local/project-library/p033-d-selected/`. The complete previous comparison, including its screenshots and B/C/D1 previews, is now `.local/project-library/archive/p032-bc-and-d1/` (**159 files preserved unchanged**). The earlier selected B prototype is now `.local/project-library/archive/p031-b/` (**109 files preserved unchanged**). The older P03 A archive remains separate. All archive hashes were checked after moving.

Run `p033-d-selected/serve.py` for the selected preview and `archive/p032-bc-and-d1/serve.py` for archived alternatives. Both servers are loopback-only and serve explicit preview allowlists, not private review or source records. The local `current-design.json` records D as the selected prototype and explicitly retains the no-website-change boundary.

## Workshop

The six “Still taking shape” entries keep their exact cover pixels, natural 2:3 ratio, titles and development states. Their covers are limited to **108px wide on desktop**, **98px on tablet** and **82px on mobile**. Desktop/tablet use one six-card shelf; mobile uses two rows of three. The original D1 desktop covers were approximately 195px wide, so this is a substantial reduction in visual weight. The complete button remains a usable touch target and can still open project details.

## Featured information and media

FSTP's image-led structure now guides all six featured states:

- Clear purpose, platform, status and primary/secondary actions.
- Short, source-backed capabilities for FSTP, ZenPlay and Goblin.
- A larger responsive screenshot stage, using existing native/full-size variants where needed.
- Named screenshot thumbnails, screenshot-level previous/next controls, an explicit full-screen action, a native full-size viewer and truthful published-media captions.
- Compact technology information and a project-specific scope/setup note.
- The authentic portrait cover remains separate and undistorted.

The new copy is local prototype data. The production catalogue was not modified. FSTP's supported classic-Windows scope is explicit; ZenPlay's optional online features and offline readiness are qualified; Goblin's media remains identified as its published v0.2.0 interface. No prices, performance claims, fabricated release states or new download destinations were added.

### Screenshot gaps at the original refinement

**Superseded by the current-capture follow-up below.** The following records the initial D refinement's media limitations.

FSTP, ZenPlay and Goblin use their existing published/captured gallery images. Their source pixels and captions are retained; the presentation and navigation are improved. This pass did not create replacement screenshots.

Ember and Elma's historical app captures remain excluded, and ClipSift's GUI capture remains excluded because of local-path/privacy content. Those three now use a clearly labelled **Project overview / How it works** summary and their accepted cover, not a simulated app screen. ClipSift retains its existing official walkthrough link without embedding or downloading the video.

Elma's current [public README](https://github.com/uxillary/AIIDE/blob/main/README.md) supports local Ollama chat, bounded repository context and reviewed one-file changes, with developer-toolchain setup. Ember's current public repository documentation supports explicit supervised mining, local telemetry and user-controlled Stop/Quit; no qualified public application release is claimed. Its newer website source did not supply a suitable application screenshot for this pass. No native application or mining process was launched, and no source repository was edited.

Current cleared screenshots for Ember, Elma and ClipSift remain the next media improvement. They require deliberate source selection and privacy review; missing media was not invented or silently replaced with older captures.

## Validation and evidence

**72/72 browser checks passed** at 1440, 1024 and 390px. Coverage includes twenty unique projects, 6/8/6 tiers, the reduced Workshop dimensions, natural cover proportions, decoded media, no horizontal overflow, all six featured states, screenshot selection/arrows, full-size viewing/Escape, search/category/reset, dedicated detail/back navigation, keyboard/touch, light theme and reduced motion. A transient local image-request issue found during review was corrected in the preview server and fallback handling; the final captures contain no browser/script errors.

Whole-page dark/light captures and six individual featured-stage captures are in `.local/project-library/p033-d-selected/screenshots/`. Desktop FSTP and Elma states and the full mobile light page were visually inspected. The current default retains FSTP as the first featured project; switching remains manual.

Preservation checks confirm **238 non-planning website files unchanged**, **all twenty accepted cover sets unchanged**, both archived prototype trees unchanged and unchanged Git HEAD. Existing unrelated worktree changes were preserved. No commit, push, merge or deployment was performed.

The original website implementation remains intact. D is selected as the future prototype direction; this refinement is ready for owner visual review before any website integration.

## Current-capture follow-up — 11 December 2026

The owner subsequently requested current Ember, Elma and ClipSift screenshots and a much smaller gallery navigation area. The selected D prototype now has three views for each: Ember's actual current frontend in its isolated Ready/session/Statistics preview; Elma's actual current mainline frontend with an empty workspace and explicitly sample repository/file data; and ClipSift's current Windows GUI at idle, plus two labelled detail crops of the same window. Captions distinguish simulated telemetry, fixture repository data and empty results. No mining, AI inference, real footage or private user paths were used. Historical held assets remain excluded. These images are local review material; website/publication clearance is still separate.

Screenshot arrows and count now share a compact toolbar beside full screen, removing the separate full-width row. The 44px touch targets remain. **144/144 browser checks passed** at desktop, tablet and mobile widths. Updated evidence, reusable derivatives, source provenance and a pre-change D backup are in `.local/project-library/p034-captures/`. The active prototype remains `p033-d-selected/site` on port 43807.

Verification confirmed the same 238 website files, B/C/D1 archives, 20 cover records and Git HEAD unchanged; the 209 checked Ember source/runtime files also match their capture baseline. No website changes, commits, pushes or deployments were performed. Owner visual review is the next step.
