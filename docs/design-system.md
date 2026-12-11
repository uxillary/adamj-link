# adamj.link shared design foundations

P04–P07 owner accepted · H01 homepage **B / Living Creative Hub** selected and H02 authorised · 11 December 2026. H02 is owner accepted; P08 release preparation is in progress. The shared shell now serves Home, Projects and the secondary pages; the library composition and approved art are preserved. Elma/Ember retain their approved settings/core and start static with one floating Play/Pause control.

## Principles

Keep the established Inter typography, mint/copper identity, technical labels, thin separators and authentic activity. Let the work supply the colour. B’s portrait artwork, quiet project light, concise captions and compact detail surfaces create hierarchy without a dashboard or a separate application. Preserve static content, honest release states, existing destinations and lightweight enhancement.

## Tokens and themes

[`styles/tokens.css`](../styles/tokens.css) is the shared CSS authority, imported by `main.css`. The existing light/dark variables were moved without changing their values. New components opt into the additional tokens; existing pages retain their current presentation. Do not introduce another theme storage key, body theme class or page-local palette.

| Role | Variables / convention |
| --- | --- |
| Identity | `--brand: #55e6a5`, `--accent: #ff6347`; use `--brand-ink` for readable mint-family text/focus in both themes (`#047857` in light) |
| Canvas and text | Existing `--surface`, `--text`, `--text-strong`, `--text-soft`, `--muted`, `--border`, `--ring` remain authoritative |
| New surfaces | `--surface-raised`, `--surface-tint`, `--radius-surface`, `--radius-control` |
| Depth | `--shadow-card`, `--shadow-raised`, `--edge-highlight`; one thin edge and restrained shadows, with no frosted application shell |
| Project identity | Each catalogue record owns `accent`; the surface exposes it as `--project-accent`, with theme-aware `--project-ink` for small text |
| Ambient light | `--ambient-rest`, `--ambient-active`, `--ambient-blur`; decorative radial light outside the artwork, never a colour filter on the image |
| Interaction | `--focus-width`, `--target-min`, `--motion-fast`, `--motion-surface`, `--ease-surface`, `--hover-lift` |

The existing `scripts/theme.js` sets `.dark` on the root before rendering; `scripts/main.js` owns the utility theme button and `localStorage.theme`. Dark is the existing default. Light mode changes the environment and darkens accent text for contrast; accepted artwork is identical in both themes. Project primary actions use dark text on the supplied pale project accents. Verify contrast when adding a new accent. Existing `data-radius` behaviour remains in `main.css`; the new capsule’s artwork stays rectangular and its detail surface has a small fixed radius, as in B.

## Typography, layout and rhythm

Use `--font-sans` (Inter, existing site loading) and `--font-mono` for small editorial labels, counts and technology metadata. New opt-in type roles are `--type-display` (30–43px), `--type-heading` (24–29px), `--type-title` (25px), `--type-body` (14px), `--type-small` (12px), and `--type-label` (10px). Headings use `--leading-heading: 1.15` and `--tracking-heading: -.045em`; body uses 1.6. Preserve semantic h1 → h2 → h3 order. Compact capsule names sit within the accessible control; real section/detail headings establish the outline.

The spacing scale is 4 / 8 / 12 / 16 / 24 / 32 / 44 / 56px (`--space-1`…`--space-8`). Use `--section-rhythm` for section separation, not a uniform margin on every text node. B’s main introduction uses 42px above and 28px below; editorial headings sit about 24px from their shelf. Small optical adjustments remain local to the page.

Widths: `--content-wide: 80rem` for the library, `--content-standard: 72rem` for the existing shared shell, `--content-reading: 44rem` for longer prose. `.project-library` uses the wide width with `--gutter` at 56 / 36 / 18px. It is intentionally wider than the current header; do not widen every existing page to match it.

| Breakpoint | Purpose |
| --- | --- |
| 1250px | Flagship captions move below their covers; three columns remain |
| 1100px | Library gutter becomes 36px; workshop becomes three columns; browse controls stack |
| 600px | Gutter becomes 18px; every shelf becomes two columns; details stack; rhythm becomes 34px |
| Existing 640 / 767 / 768 / 900px | Retained site-shell and legacy-page rules; migrate only during a separately approved redesign |

CSS media queries use literal values because custom properties cannot define query thresholds. Do not add near-identical breakpoints to the same component without a content-driven reason.

## Shared components and page boundaries

- `main.css` remains the authority for the global header/navigation, footer, utility controls, existing buttons/links, background, reveal behaviour and existing pages. The generator reuses the homepage's actual header/footer/utility markup, setting Projects as current and resolving Writing to `/#writing`; `main.js` remains the shared controller. B’s standalone prototype shell is excluded.
- P07 adds bounded Projects-shell qualifications: a theme-token light header background, readable footer labels, stronger focus/target treatment and a named utility region. They do not alter other pages. The header uses 64/128px lossless display derivatives of the existing public mark, rather than downloading the 1024px PNG for a 32px slot. Future shared-shell adoption should be reviewed and measured during H01.
- `project-components.css` owns opt-in `.project-capsule` and `.project-detail`: intact cover, name/status, ambient light, selection indicator, detail identity, technology chips, primary/text actions and focus/motion. It contains no library shelf widths or global element resets.
- `projects.css` scopes composition to `.project-library`: introduction, category/search controls, 6/8/6 shelves, editorial headings, inline panel layout, archive and dedicated detail arrangement. The superseded Projects-only cascade was removed from `main.css`.
- `project-library.js` enhances an already complete static catalogue. Keyboard selection focuses the following detail region; Close/Escape returns to the capsule. Pointer selection keeps its cover anchored. Filters announce result counts. Selection also has a checkmark and `aria-expanded`, so colour is not the only cue.
- `project-details.js` renders the expanded showcase and shared actions/technology metadata from the same project record. `media-gallery.js` and opt-in `media-gallery.css` own screenshot navigation and the native full-size dialog; they contain no library routing, shelf or project-specific media logic.

For example, Pro and ClipSift details use the authentic, selected brand symbols from the same media records as their covers. P04's Ember/Elma hooks now consume the accepted P05 media through one shared player; all other projects remain static. Use a reusable component only where it has a concrete consumer; no new component framework or general router is needed.

## Authoritative project and media contract

[`data/projects.json`](../data/projects.json) owns public names, stable IDs, tier/category, qualified status, purpose line, description, technologies, public destinations, accent and media. Planning inventories and prototype data are historical evidence. Do not copy their older descriptions back into production consumers.

`node scripts/build-project-library.mjs` generates `projects/index.html` from this catalogue, `projects/library.template.html`, and the existing homepage shell. `node scripts/build-project-library.mjs --check` detects stale generated content and missing media. The generated page embeds the same JSON for enhancement, so there is no request required to see or browse the collection. Edit the catalogue/template, then regenerate; never hand-edit the output. After changing homepage shell markup, regenerate/check the library too. Shell extraction deliberately fails if the expected structure disappears; a future approved site template pass can replace this small bridge with shared includes. Future homepage generation should import this same JSON, or fetch it progressively while retaining static content.

```js
// A future homepage consumer selects existing records, not duplicate copy.
const featured = catalogue.projects.filter(project => project.tier === 1);
const pro = featured.find(project => project.id === 'font-size-tweak-pro');
// pro.accent; pro.description; pro.links; pro.media.cover; pro.media.brand
```

| Media field | P04 contract |
| --- | --- |
| `media.cover` | Local `src`, width/height, alt, `fit: contain`, and two dimensioned `srcset` variants (300×450 / 600×900 WebP); portrait 2:3, no crop, zoom or recolouring |
| `media.brand` | Optional genuine symbol with local source, alt and display dimensions; loaded only when relevant details open |
| `media.character` | Optional identity, availability state and poster; the corrected Ember poster is shared by static and animated consumers |
| `media.motion` | `null` for eighteen projects; version 1 `owner-accepted` configuration for Elma/Ember. Explicit selected paths, bytes/hashes, layer order, sprite geometry/timing and treatments; no asset discovery by filename |
| `media.gallery` | An array, empty where no appropriate supporting media is cleared. Image records contain stable ID, title, alt, caption, native dimensions, selected `src`, dimensioned `srcset`, `thumbnail`, `full` and provenance. Each derivative records bytes/SHA-256; the generator verifies it. Native proportions are preserved with `contain`. |

Each motion record has `enabled`, `defaultTreatment` and `defaultClip`. These are catalogue controls, separate from visitors' saved manual/Random choices. To disable just Ember (or just Elma), set that record's `media.motion.enabled` to `false`, run `node scripts/build-project-library.mjs`, and refresh. Its complete current poster remains in shelves and detail views; no optional assets for that project load. Set `enabled` back to `true` and regenerate to restore motion. Keep the full configuration in place: no asset deletion, configuration copying or Git reset is required. The generator validates defaults and selected media hashes.

Public derivatives are under `public/project-library/<id>/`. The original 40 covers and two brand symbols are preserved unchanged. P05 adds sixteen selected lossless motion files and two versioned Ember posters with corrected core registration. Metadata references the corrected version consistently, and optional motion loads only on intent. Use image dimensions to reserve space, `sizes` appropriate to the consumer, a high priority only for the leading cover, and lazy loading elsewhere. Failed cover loads reveal a named fallback. Compact homepage previews should reuse the 300px image; use brand symbols for small identity treatments rather than squeezing a cover into a tiny cropped frame. A future landscape/editorial artwork role needs its own explicit composition, dimensions and rights decision.

## Interaction and motion

Keep controls at least 44px in the new detail/filter treatments. Focus is visible in both themes; links retain meaningful action labels. Hover lifts the cover by 3px and raises the surrounding light; the pixels inside the cover stay fixed. Selection is persistent until closed or filtered away. The archive uses native details/summary. Without JavaScript, all twenty covers link to readable static descriptions, technology lists and public destinations; enhancement-only controls stay hidden.

Reduced-motion tokens remove component transitions, lift and animated ambient changes. Future animation must remain optional: static poster first, explicit approved media, visibility/pause controls, reduced-motion fallback, frame geometry and measured byte/runtime budgets. Keep this lifecycle in the established shared controller. Never add separate homepage and library animation engines.

P05 establishes that controller in `scripts/living-artwork.js` with opt-in `styles/living-artwork.css`. `scripts/project-artwork.js` connects it to the library's existing selection/detail lifecycle and user controls; the homepage does not import it. The shared contract covers ordered independent layers, native horizontal sprite cells, exact frame sequences/timing, fixed character registration and Gentle/Living/Expressive environmental settings. The complete current poster stays underneath; layers are revealed only after all required assets decode and match their dimensions.

One controller arbitrates every registered surface: hover is temporary; explicit project selection keeps ownership; Pause holds the current frame; Static restores the poster. Living is the default; Static/Gentle/Living/Expressive/Random and Elma Idle/Working/Random choices are retained in `aj_artwork_preferences`. Random chooses once on fresh activation, preserving source timing and the choice through pause/resume, visibility suspension and responsive reflow. The floating Play/Pause utility remains visible above the back-to-top arrow; each page visit starts static and requires explicit Play (owner refinement, 11 December 2026). Old autoplay preferences do not override this default. No sprite timer runs while paused, offscreen, hidden or reduced-motion. Reduced motion also prevents optional downloads on cold load and does not autoplay when the preference is restored. Layers are decorative and cannot intercept capsule/link interaction. See [the living-artwork contract and reuse example](living-artwork.md), [prototype evidence](../planning/project-library/19-p05-living-artwork.md) and [accepted integration/core correction](../planning/project-library/21-p05-accepted-integration.md).

## Details, galleries and discovery

Keep the accepted inline panel as the default card interaction. Its explicit Details / Details & media link opens `#project/<stable-id>`, an expanded version of the existing detail view. Browser Back preserves filters, selection and return focus. Direct-entry visitors can return to the corresponding capsule. The same canonical fragments point to static summaries without JavaScript; old `#project-<id>` links still work.

`details.capabilities` contains at most three useful statements; `details.note` qualifies availability or setup when helpful. `aliases` supports identity searches such as Squish → Ember and Elma → AIIDE. `discovery` is an explicit set of collection keys (`released`, `web`, `developer`, `creative`, `workshop`), separate from category and prominence tier. It is not a release-date feed. Search words combine with the chosen category and collection; reset clears all three.

Pro has three publicly published pre-release app screens; captions preserve that qualification. ZenPlay uses three current public Classic gameplay captures, including a phone-width Sudoku board. Goblin's two captures explicitly show published v0.2.0. 404cache demonstrates the single-image case. Projects without supporting media omit the gallery entirely. ClipSift links to its optional published walkthrough without loading a third-party player or audio.

```js
import {renderProjectShowcase, projectHref} from '/scripts/project-details.js';
import {mountMediaGallery} from '/scripts/media-gallery.js';
const project = catalogue.projects.find(p => p.id === 'font-size-tweak-pro');
// A homepage capsule can simply link to `/projects${projectHref(project)}`.
// Mount only when a visitor opens a relevant detail surface:
host.innerHTML = renderProjectShowcase(project);
const gallery = mountMediaGallery(host.querySelector('.project-gallery'), {
  items: project.media.gallery, name: project.name,
  onOpen: () => artwork.pause(),  // optional surrounding-player integration
  onClose: () => restorePlaybackIfAllowed(),
});
// Before replacing/removing this detail surface:
gallery.destroy();
```

For a project with no gallery, omit the mount and container. Include `project-components.css` for the surface and `media-gallery.css` for the gallery; choose the consumer's own layout and project accent. `renderProjectShowcase` uses the Projects layout classes in `projects.css`; a future homepage should normally link to it or compose its own compact layout from the same record. The gallery itself is reusable without that page CSS.

Gallery construction requests only the selected project's responsive first image and relevant small thumbnails. Native files load on enlargement; a small mobile capture may already be at native size. Previous/next, thumbnail buttons and arrow keys change selection; images stay uncropped in a fixed stage. Caption boxes share a grid cell to reserve the longest caption's height. A native dialog provides focus containment and Escape; closing restores the invoking image button. Buttons meet the 44px target. Failed images show a named fallback, while failed thumbnails retain their text label. There is no slideshow, timer or autoplay. Destroy the mounted component when leaving its detail view to remove the dialog and its media.

The owner refinement on 11 December removes the Motion settings menu and separate toolbar. One labelled Play/Pause icon lives above the arrow in the shared utility stack, with 44px targets aligned to the existing controls. Play enables hover/selection playback and resumes an explicitly selected character; Pause holds its frame. Each new page visit starts static, including direct project links. The catalogue, retained treatment/clip preferences and private P05 comparison preserve the approved alternatives. The shared player, sprite geometry, timing, light and layers are unchanged.

The collection selector uses a transparent native select and theme-aware options, aligned with search. At desktop widths it shares the category row; below 1100px the collection/search controls share a compact second row. Mobile categories use a balanced three-column layout. Introductory metadata forms a separate compact line below the main copy at tablet widths, preventing the previous uneven column wrapping. All refinements are scoped to the Projects page.

P07 reserves the enhanced browse bar before first paint using a tiny head-set class. Reserved controls stay invisible until the deferred module enables them; without JavaScript the static catalogue remains complete. Do not hide the whole page to mask layout shifts. Gallery announcements use a self-contained visually hidden rule, so the reusable gallery does not depend on Tailwind's accessibility utility. Explicit image retry and named failure states remain available. Full-size navigation requests native media only; the stage updates on close instead of downloading previews behind the dialog.

## Future homepage integration

Carry B’s strongest ideas into a separately approved homepage pass: a small featured capsule shelf, project-specific light, readable editorial headings, compact previews and authentic brand art. Reuse the current header/footer/utility controls until a deliberate shared redesign is accepted. Recommendations are not instructions to change them during P04.

Use the shared catalogue for featured IDs and currently building collections; tier is prominence, not release state. Before implementing “recently shipped,” add verified release dates and a structured lifecycle field to the same records: do not sort status strings or invent dates. Keep any homepage curation as a list of IDs, not duplicate metadata or art files. Preserve the existing activity/achievement data sources (`main.js`, `gh-contribs.js`, Automated) and distinguish those changing measurements from curated project facts. Link metrics by stable project ID only when an evidence-backed mapping exists.

```js
// A compact future homepage consumer: one record, one destination, shared art.
const project = catalogue.projects.find(p => p.id === 'zenplay');
previewLink.href = `/projects${projectHref(project)}`;
previewLink.style.setProperty('--project-accent', project.accent);
name.textContent = project.name;
summary.textContent = project.description;
cover.src = project.media.cover.src;
cover.srcset = project.media.cover.srcset.map(a => `${a.src} ${a.width}w`).join(', ');
cover.sizes = '(max-width:600px) 42vw, 220px'; // Match the actual H01 layout.
cover.width = project.media.cover.width;
cover.height = project.media.cover.height;
cover.alt = project.media.cover.alt;
cover.loading = 'lazy';
```

Compose that markup with `.project-capsule`, `.cover` and `.card-label`; preserve native 2:3 proportions and include `project-components.css` plus the existing token/theme authority. The example's `name`, `summary` and `cover` are consumer-owned DOM nodes. Gallery mount/destroy is independent of page layout. Living artwork uses one `LivingArtworkController` per document, the same `media.motion` record and explicit Play policy; the Projects adapter's selection/DOM queries should not be copied into a homepage. See [the shared player example](living-artwork.md).

H02 resolves the homepage story from the catalogue, with ordered curation in `data/homepage.json`. ClipSift's verified release facts now live under `lifecycle`, and the existing book purchase URL under `publication`. These optional fields do not change library presentation. The generated homepage remains the shared shell authority: `sync-site-shell.mjs` applies it to secondary pages and the Projects generator extracts the same markup. Legacy unused queue/preview code and secondary-page CDN dependencies are retained; they are not metadata authorities or new homepage dependencies.

P04–P07 have explicit owner acceptance. On 11 December 2026 the owner accepted P07 and explicitly authorised H01, retaining the documented manual checks as pending. Automated contrast/semantics, genuine browser 200/400% zoom and local load/cache behaviour are now qualified; genuine spoken screen-reader output, physical-device backgrounding and deployed performance/delivery remain manual acceptance items. Editorial/landscape artwork remains separately scoped. Local integration does not authorise commit, push, merge or deployment.

[P05.1 verification](../planning/project-library/22-p051-living-artwork-integration.md) and [P06 integration](../planning/project-library/23-p06-details-galleries-discovery.md) preserve the accepted history. [P07 qualification](../planning/project-library/24-p07-qualification.md) records measured improvements, visual evidence and the outstanding manual checklist. The owner has selected H01 B and authorised H02. [H02 integration and qualification](../planning/homepage/H02-integration.md) now await owner review before any controlled release.

### H01 B accepted — H02 reuse in practice

[Two complete homepage concepts](../planning/homepage/H01-prototypes.md) now reuse the accepted system. A uses the standard content width, neutral display type and a smaller capsule shelf; B uses the wide width, mint display emphasis and a larger character stage. Both retain the same catalogue-derived content, landscape release story, compact previews, activity disclosure, writing and contact. B is now integrated through `homepage/homepage.template.html`, the catalogue build and homepage-scoped `styles/homepage.css`. `styles/site-shell.css` owns the accepted shared header/footer/utilities. Shared token values are unchanged; the [isolated H01 sources](../planning/homepage/prototype-h01/README.md) and comparison remain preserved.

Practical composition rules from that review:

- Compose a landscape showcase around the intact portrait cover; do not stretch or crop the art to fill the landscape frame. Keep action/status/capability text as HTML beside it. Compact rows link to canonical `/projects#project/<id>` destinations.
- Curation is an ordered list of IDs. The static homepage generator resolves descriptions, status, links, accents and responsive media from the actual catalogue. Optional `lifecycle.phase` / `release.{version,publishedAt,url}` records verified release facts; `publication.purchaseUrl` preserves the book destination. The release URL must agree with a canonical project action. Further chronological collections still need verified lifecycle facts.
- Reserve room for both capsule captions and the shelf's destination link. At mobile sizes, keep project light within the page gutter. Give activity three prominent genuine measures and retain the other metrics/log in an accessible disclosure.
- Register every Elma/Ember placement with one imported `LivingArtworkController`. Use the same motion records, treatment/clip preferences, geometry and lifecycle. The homepage adapter owns selection and explicit Play policy, not sprite rendering or clocks. A project's `media.motion.enabled:false` renders its complete static presentation without changing the engine or assets.
- A walkthrough is an ordinary external link until intent; an optional dialog may then mount a non-autoplay player and remove it on close. No initial sprite, gallery or video-player download is needed for these compositions.

The owner selected B and authorised H02 on 11 December. Its exact composition and shared shell are integrated locally. Build Home first, synchronise secondary shells, then regenerate Projects; each command supports `--check` (see [the integration report](../planning/homepage/H02-integration.md)). All seven other main HTML regions remain identical. Targeted legacy secondary label colours use readable theme tokens; no page content/layout is redesigned. The existing Automated counters, writing handler, contact backend and production analytics remain intact.

The new homepage reuses the approved Inter subset from `public/fonts/`, with its OFL licence. Its `:where(.homepage-page)` scope avoids increasing generic selector specificity and preserves B’s responsive cascade. Only the shell stylesheet is shared with legacy pages. New media must keep that separation; do not import the homepage composition CSS into Projects.

Every new document starts static. Character selection is enabled after the shared player registers; without JavaScript, selection buttons stay disabled at full poster opacity while project-title links work. The single Play/Pause utility is created only where living artwork is enabled. The catalogue’s independent switches were verified by isolated builds for each character and both together. The shared keyboard clearance handler now lives in `main.js`; at very short viewports, the header scrolls away and footer clearance prevents utilities fully obscuring compact targets.

Walkthrough dialogs preserve ordinary external-link fallback, mount only on intent and resolve their video ID from the canonical link. Provide keyboard Close controls on both sides of an embedded player, preserve parent Tab boundaries and restore the invoking link. Escape from a focused third-party iframe is not guaranteed; keep an explicit parent close path. Genuine screen-reader, physical-device, player and deployed-service checks remain pending. Local preview proxies are review tools, not production API implementations.

### H02 acceptance and P08 release boundary

H02 is owner accepted. [P08 preparation](../planning/release/P08-release-readiness.md) packages the approved snapshot through an explicit static allowlist and separate unchanged Functions. The owner excluded concurrent contact-verification work from this release; it remains in the editing workspace. Planning, prototypes, templates and build/development scripts must not be uploaded as static assets.
