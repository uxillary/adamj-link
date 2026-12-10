# adamj.link shared design foundations

P04 · 10 December 2026 · accepted Project Library **B / P03.1** is the visual reference. This is an incremental foundation for the whole site. The homepage is unchanged; P05 requires owner acceptance of P04 first.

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
- `project-components.css` owns opt-in `.project-capsule` and `.project-detail`: intact cover, name/status, ambient light, selection indicator, detail identity, technology chips, primary/text actions and focus/motion. It contains no library shelf widths or global element resets.
- `projects.css` scopes composition to `.project-library`: introduction, category/search controls, 6/8/6 shelves, editorial headings, inline panel layout, archive and dedicated detail arrangement. The superseded Projects-only cascade was removed from `main.css`.
- `project-library.js` enhances an already complete static catalogue. Keyboard selection focuses the following detail region; Close/Escape returns to the capsule. Pointer selection keeps its cover anchored. Filters announce result counts. Selection also has a checkmark and `aria-expanded`, so colour is not the only cue.

For example, Pro and ClipSift details use the authentic, selected brand symbols from the same media records as their covers. Ember and Elma have static character hooks; this milestone does not load a sprite or start animation. Use a reusable component only where it has a concrete consumer; no new component framework or general router is needed.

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
| `media.character` | Optional identity, `state: static`, and poster; no runtime strips or private layers are public |
| `media.motion` | `null` means no approved runtime motion; do not discover assets by filename or infer permission from a character hook |

Public derivatives are under `public/project-library/<id>/`; the approved art is copied unchanged and shared by every consumer. Only 40 cover variants and two selected brand symbols are included. Use image dimensions to reserve space, `sizes` appropriate to the consumer, a high priority only for the leading cover, and lazy loading elsewhere. Failed cover loads reveal a named fallback. Compact homepage previews should reuse the 300px image; use brand symbols for small identity treatments rather than squeezing a cover into a tiny cropped frame. A future landscape/editorial artwork role needs its own explicit composition, dimensions and rights decision.

## Interaction and motion

Keep controls at least 44px in the new detail/filter treatments. Focus is visible in both themes; links retain meaningful action labels. Hover lifts the cover by 3px and raises the surrounding light; the pixels inside the cover stay fixed. Selection is persistent until closed or filtered away. The archive uses native details/summary. Without JavaScript, all twenty covers link to readable static descriptions, technology lists and public destinations; enhancement-only controls stay hidden.

Reduced-motion tokens remove component transitions, lift and animated ambient changes. Future animation must remain optional: static poster first, explicit approved media, visibility/pause controls, reduced-motion fallback, frame geometry and measured byte/runtime budgets. Keep this lifecycle in one shared controller if P05 establishes one. Never add separate homepage and library animation engines.

## Future homepage integration

Carry B’s strongest ideas into a separately approved homepage pass: a small featured capsule shelf, project-specific light, readable editorial headings, compact previews and authentic brand art. Reuse the current header/footer/utility controls until a deliberate shared redesign is accepted. Recommendations are not instructions to change them during P04.

Use the shared catalogue for featured IDs and currently building collections; tier is prominence, not release state. Before implementing “recently shipped,” add verified release dates and a structured lifecycle field to the same records: do not sort status strings or invent dates. Keep any homepage curation as a list of IDs, not duplicate metadata or art files. Preserve the existing activity/achievement data sources (`main.js`, `gh-contribs.js`, Automated) and distinguish those changing measurements from curated project facts. Link metrics by stable project ID only when an evidence-backed mapping exists.

Selected character motion and editorial/landscape art remain later approval gates. Screen-reader review, real devices, broader contrast/zoom and production performance checks remain P07 work. Do not proceed to P05 until the owner accepts P04; no commit, push, merge or deployment is implied by this integration.
