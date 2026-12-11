# P06 — Details, galleries and discovery

10 December 2026 · `redesign/project-library` · **OWNER ACCEPTED in the P07 brief on 11 December 2026**, including the latest controls refinement below. This is the historical P06 record; [P07 qualification](24-p07-qualification.md) records subsequent bounded fixes. No commit, push, merge or deployment.

## Owner refinement — 11 December 2026

The latest owner direction supersedes the motion-settings presentation in the initial P06 record below. Removed the production settings menu and separate motion toolbar. One floating Play/Pause icon stays above the back-to-top arrow. Every page visit starts static with Play visible, including visitors with an older saved playing preference and direct project links. Explicit Play enables the approved hover/selection behaviour; Pause retains the current frame. Approved variants and independent enable switches remain in the catalogue/preferences and preserved comparison environment.

The collection selector now has a transparent closed state and theme-aware native options. It aligns with search, with one navigation row on desktop and two compact rows at tablet widths. Mobile categories form a balanced three-column layout. Tablet introduction/metadata wrapping is cleaner, and the utility icons share aligned 44px targets. Changes remain scoped to the Project Library.

**112/112 focused checks pass:** six widths (1440/1024/842/600/390/320), both themes, aligned controls, filtering/search, default Play, keyboard/touch toggling, selected/detail playback, one active character, reload/static defaults, reduced motion, offscreen/hidden suspension, failed-animation fallback and no-JavaScript browsing. Visual captures and results are in ignored `.local/project-library/p06-polish/`. All 95 current public artwork/media files, authoritative catalogue, global CSS and shared animation engine retain their pre-refinement hashes. Syntax, generated-page and whitespace checks pass. Earlier P06 test results below are the historical integration record; assertions expecting the removed settings UI/autoplay are superseded by this refinement.

## Acceptance and preview

The owner accepted P05.1 with “ok continue plz” after the integrated artwork review and motion-controls discussion. This stage preserves that result. All twenty cover designs, the corrected Ember core, native sprite geometry/timing, approved lighting/treatments, manual/Random choices and independent animation switches remain intact.

- [Current Project Library](http://127.0.0.1:43807/projects)
- [Pro: expanded details and three-image gallery](http://127.0.0.1:43807/projects#project/font-size-tweak-pro)
- [ZenPlay: desktop/mobile gameplay](http://127.0.0.1:43807/projects#project/zenplay)
- [404cache: single-image example](http://127.0.0.1:43807/projects#project/infinite-curios)
- [Workshop example without supporting media](http://127.0.0.1:43807/projects#project/pure-scottish)
- [Accepted P05.1 baseline](http://127.0.0.1:43809/projects), preserved from `d514a6e`; [P05 motion comparison](http://127.0.0.1:43808/) remains separate.

The baseline archive, extracted checkout, before/after captures, fixtures and verification outputs are ignored under `.local/project-library/p06/`. Existing P04/P05 preservation remains intact. The preview server exposes only an explicit public file map; it does not serve the repository root, planning records or private review tree.

## Final interaction

**A remains the default:** clicking a capsule opens the accepted compact inline panel after its visual row. Its explicit Details / Details & media action opens **B**, the refined existing `#project/<id>` view: intact cover, authentic brand where available, concise purpose, qualified status, up to three capabilities, meaningful actions and optional supporting media. Technology details are secondary and collapsible. This extends the established interaction rather than replacing it with an overlay/router/application.

The gallery offers a selected image, caption, compact labelled thumbnails, previous/next, arrow keys and a native full-size dialog. Native proportions remain uncropped; the stage and longest caption reserve space across selection changes. Dialog Escape/Close returns focus to the invoking image. Single-image galleries omit redundant navigation; projects without cleared media omit the gallery. Failures retain names, captions and working navigation/close controls.

The small Motion settings menu contains all owner-retained choices. Pause/Resume stays directly accessible beside it and in the existing utility stack. Choosing a preference closes settings and restores summary focus. Escape closes settings before the inline project panel. No new character effects or motion engine were introduced.

Category and search remain. An explicit collection selector adds released software, web applications, developer tools, creative work and workshop discovery. Search includes aliases (Squish, Elma, FST, earlier project identities), capabilities and qualified status, with all search words matched. These facets intersect; reset clears them. Prominence remains the approved 6/8/6 tiers, separate from release state. No release dates were invented. Three mojibake status separators were corrected.

Canonical fragments work in enhanced and static HTML. Modified/new-tab links lead to the expanded project view; ordinary clicks retain inline selection. Browser Back returns focus and preserves filters/selection/scroll. A directly entered detail can return to its corresponding capsule. Legacy `#project-<id>` links retain inline selection, including same-document hash navigation. Unknown project IDs safely leave the collection available.

## Selectively published media

P01 was used as a discovery pool. Held source files were not automatically promoted. The selected resources were independently inspected for privacy, authenticity and current public availability:

| Project | Supporting media | Public provenance and qualification |
| --- | --- | --- |
| Font Size Tweak Pro | Home, Fine tune, Preview | The current [official website](https://fontsizetweak.pro/) and [setup guide](https://fontsizetweak.pro/setup/) publish these exact app exports. Downloaded bytes matched the local published files by SHA-256. Captions preserve **pre-release** status; the sample preview is explicitly illustrative. No activation, checkout or unpublished packaging material. |
| ZenPlay | Solitaire, phone-width Sudoku, enlarged Mahjong board | Fresh isolated captures of the public [Solitaire](https://playadfree.games/games/solitaire/), [Sudoku](https://playadfree.games/games/sudoku/) and [Mahjong](https://playadfree.games/games/mahjong/) games. Classic artwork, no account, personal progress or pending Heritage/identity assets. Captured 10 December 2026. |
| Maintenance Goblin | Overview and maintenance log | Exact screenshots published by the [official project website](https://uxillary.github.io/maintenance-goblin/); remote/local hashes matched. Captions identify **v0.2.0**, rather than implying newer source development. No usernames, personal paths or identifying hostnames; machine-specific demonstration metrics are qualified. |
| 404cache / Infinite Curios | Current homepage | Fresh capture of the [public website](https://infinite-curios.pages.dev/), with analytics declined in the isolated browser. No logged-in state. |
| ClipSift | Optional walkthrough action | Link taken from the official site's published walkthrough. No embed, video download or audio autoplay. Playback/download functionality was not exercised. |

Ember and Elma retain their accepted living artwork. Historical app captures remain held; they are not presented as current application interfaces. ClipSift's GUI image contains local paths and is excluded; its conceptual promotional hero is not represented as a screenshot. Synthtax's historical empty prototype capture was not worth adding. Private voice captures, unfinished book interiors, unreleased audio and identifiable CCTV subjects remain excluded. These media gaps are deliberate, not fabricated placeholders.

Nine image records produce **35 public WebP derivatives, 2,225,218 bytes total (2.12 MiB)**. Full-size files preserve native dimensions and source pixels (exact published WebP files for Pro; lossless PNG-to-WebP for public captures). Responsive stage/thumbnail derivatives use quality 90 WebP with no crop. Every published derivative has dimensions, measured bytes and SHA-256 in the catalogue. No new capsule artwork was generated.

## Shared architecture and reversal

`data/projects.json` remains the single source for identity, copy, status, actions, capabilities, aliases, collection facets and media. `media.gallery` contains only explicit reviewed image records: ID/type/title/alt/caption, native dimensions, stage variants, thumbnail, full-size derivative and public provenance. Generator checks verify paths, dimensions, bytes and hashes alongside the existing cover/motion validation.

`scripts/project-details.js` renders common project actions/technology information and the showcase. `scripts/media-gallery.js` owns the event-driven gallery lifecycle; `styles/media-gallery.css` is opt-in and consumes the existing theme tokens. Page layout remains in `projects.css`; no global theme or homepage styles changed. Gallery destruction removes its full-size dialog and image. It can accept surrounding-player suspend/resume callbacks without embedding a second animation implementation.

The [design-system document](../../docs/design-system.md#details-galleries-and-discovery) provides the media contract and mount/destroy example. A future homepage can link directly to `/projects#project/<id>`, use the same record for a compact preview, or mount this gallery on intent. It should not copy descriptions or artwork. Recent-release ordering still requires verified release dates; existing activity/achievement metrics retain their current sources.

To remove a gallery, set that project's `media.gallery` to `[]` and regenerate. To disable either character, set only its `media.motion.enabled` to `false` and regenerate; its complete approved poster remains. All configuration and assets can be retained for restoration. Both independent switches and re-enabling were verified in isolated fixtures. No destructive Git operation is required. The accepted baseline is independently previewable for comparison.

## Verification and measurements

Real headless Microsoft Edge, using the already installed Playwright; no dependencies installed:

- **170/170 P06 gallery/discovery checks:** 1440, 820, 390 and 320px in dark/light themes; relevant-only downloads, native proportions, stable image stage, thumbnails/arrows, dialog focus/Escape, 44px controls, browser Back, all twenty deep-link views, single/no-image cases, static no-JavaScript content and failed stage/full-size images.
- **85/85 retained motion integration checks:** four viewport widths, one active scene, unchanged core layer, manual/Random choices, pause/resume, resize, persistence, selected/full views, reduced motion, static browsing and failed animation fallback.
- **18/18 lifecycle/whole-page checks:** animated covers alongside the full static library in desktop/tablet/mobile dark/light views; offscreen suspension, retained phase on return, controlled document-hidden suspension and live reduced-motion changes.
- **21/21 reversal checks:** each character disabled separately, both disabled, saved preferences, no disabled media requests, other character still playable, no orphan controls, and exact generated output after re-enabling.
- **28/28 existing-page comparisons:** homepage, About, Contact, Privacy, Terms, Site information and 404 at desktop/mobile in both themes. Computed styles and geometry match the retained baseline with external responses held stable. Backend delivery is outside these rendering checks.
- **9/9 additional interaction checks:** explicit emulated touch, legacy/direct-link return, caption stability and cover failure. Results and before/after visual captures are retained locally. Keyboard and touch are browser-tested; assistive-technology conformance is not claimed.
- **5/5 navigation/privacy checks:** settled Forward → explicit Back returns to the original collection entry; Git metadata, the ignored review tree, planning inventory and source template remain unavailable through the preview server.

All **60 pre-existing public Project Library files retain their hashes**. All twenty cover/brand/character/motion catalogue records are identical to the accepted baseline. The shared shell pages, global CSS/tokens/theme/main scripts, living-artwork controller/CSS and project surface CSS retain their hashes. JavaScript syntax, generated-page validation and Git whitespace checks pass. HEAD and branch are unchanged. Source project repositories were read only; no build, edit or capture process ran inside them.

At 1440px / DPR 1 on this machine, the initial collection requests **zero gallery bytes and zero motion bytes**. Opening Pro loads **47,444 bytes** of supporting stage/thumbnails; enlarging the selected image then loads its **94,172-byte** native file. Other projects' galleries are not requested. The new gallery/details modules are approximately 7.5 KiB raw combined; the new gallery stylesheet is approximately 4 KiB raw. Catalogue details/provenance increase generated HTML by about 21 KiB raw. Production compression/caching was not benchmarked.

After garbage collection, the sample initial-page JavaScript heap increased by about **41 KB** against P05.1. A settled three-second gallery idle sample recorded **0 ms script execution, 0 layouts and about 1 ms browser task time**. The gallery owns no timer or animation loop. These are local samples, not device-energy, GPU-memory or production-performance guarantees. Detailed resource and metric output remains in `performance.json`.

## Remaining limitations and next gate

Physical-device backgrounding, mobile energy/GPU behaviour, screen-reader review, broader zoom/contrast review and deployed caching/performance remain outstanding. The preserved shared light-theme header has subdued text against its dark translucent background; revisit its contrast during P07/shared-shell review. Document-hidden handling is tested through the native visibility listener using a controlled hidden state; that does not certify OS backgrounding on a real phone. The local preview does not implement backend endpoints, and external purchases, downloads and video playback were not exercised.

The complete collection and representative multi-image, single-image and no-image details were visually reviewed in Edge, in both themes and desktop/tablet/mobile layouts. Before/after captures preserve the accepted inline/default interaction and demonstrate the richer expanded alternative. **Stop here for owner visual acceptance before P07.** The homepage, source repositories and existing activity/achievement workflows remain unchanged.
