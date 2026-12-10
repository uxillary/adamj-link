# Proposed reusable media system

P01 recommendation only. These sizes and budgets are provisional until P02 approves originals and P03 tests compositions. Preserve source masters, rights, version and approval records independently of any website export.

## Roles, geometry and formats

| Role | Suggested master/export | Responsive widths | Delivery and use |
| --- | --- | --- | --- |
| Portrait library capsule | 600×900, 2:3; optional 1200×1800 master only if authentic source supports it | 240, 360, 600 | AVIF/WebP plus fallback; artwork can be composed around a real logo, never a fabricated screen |
| Landscape feature capsule | 1280×720, 16:9 | 480, 768, 1280 | AVIF/WebP; focal point/safe region stored in manifest |
| Wide feature artwork | 1920×864, 20:9 starting point | 640, 960, 1440, 1920 | Fits Ember's authentic room ratio; supply a separate mobile crop/composition rather than destructive universal cropping |
| Social / release announcement | 1200×630, 40:21 | 600, 1200 | Keep separately authored text-safe composition; reuse approved originals, not a screenshot of the library |
| Project logo | Tight natural bounding box plus optical safe area | 128, 256, 512 for raster where supported | Self-contained sanitised SVG preferred where real source exists; lossless WebP/PNG otherwise; separate dark/light variants |
| Native application screenshot | Retain original dimensions and complete UI; no forced ratio | Up to 640, 960, native width | WebP/AVIF only if text remains readable; full-size view; no crop that removes limitations or privacy qualifiers |
| Mobile screenshot | Preserve device viewport ratio; no invented device chrome | 390 or native source, then at most native resolution | Keep tall media in a contained gallery; clear that it is web/PWA UI when applicable |
| Transparent character | Native cell/pose dimensions and ground/pivot metadata | Integer pixel multiples for Squish/Elma | PNG or lossless WebP, exact alpha and pixel edges; reference sheets are not standalone poses |
| Animated scene / preview | Exact source geometry or 720p maximum for video | Poster first; load animation only on intent | Sprite strip + metadata for tiny pixel characters; MP4/WebM for longer authentic captures; no default GIF download |
| Screenshot gallery | Ordered originals with captions and device/state/date | Thumbnail 320–480; readable detail up to native width | Lazy-load below fold; full-size asset on demand; screenshots cannot be the sole source of instructions |
| Thumbnail / fallback | 320×180 or role-specific small poster | 160, 320, 480 where warranted | Locally hosted static image; readable project text fallback if image fails |

Use `object-fit: contain` for full screenshots, logos and character sheets; `cover` only for approved composition crops with stored focal points. Capsule exports and genuine screenshots are different roles. Do not bake important status, price, navigation or accessibility information only into artwork.

## Manifest contract for P02

Each approved derivative should identify `projectId`, stable asset ID, role, revision, relative public path, width/height, format, bytes, intrinsic ratio, `alt`, caption, source record ID, rights/attribution, approval scope/date, original hash, export recipe, poster/fallback and any responsive variants. Store focal point and safe region for artwork, never arbitrary crop data for a screenshot. Animation adds logical cells/frames, frame timing, pivots, loop/one-shot rules, reduced-motion still and trigger.

The tracked public manifest must include only selected cleared exports. Keep private source paths, internal branches, creator files, original customer data and approval evidence outside it. Current discovery JSON is not this runtime manifest and all `public_display_cleared` values remain false.

Prefer a simple versioned directory such as `public/project-library/<project-id>/` in a later milestone, with reusable source masters held in their owning product or creative library. Do not create that asset directory during P01. Keep original project IDs stable when display names change; retain aliases and an explicit relationship map.

## Compression and performance targets

- Initial library media budget: aim for **at most 700 KB** compressed across visible art on a typical desktop; **at most 400 KB** on mobile. Measure actual viewports in P07.
- Thumbnail: 20–50 KB; portrait capsule: 60–140 KB; landscape: 80–180 KB; wide hero: 150–300 KB. Targets are not permission to blur small UI text.
- Responsive screenshots: typically 80–250 KB, with a larger native original loaded only on demand. Existing Pro native WebPs demonstrate that clear UI can sometimes be much smaller.
- A small decorative sprite package should target **150 KB total**; Ember's accepted room/layers may need **250 KB total** after measurement. Start with only the fallback and required idle clip. Elma's existing idle PNG is about 106 KB before any approved conversion.
- Optional video: 6–12 seconds, typically 1–2 MB, no audio/autoplay download, poster visible first, `preload="none"`. Do not load all source content recordings.
- Include intrinsic `width`/`height`, accurate `sizes` and responsive `srcset`. Eager-load only the actual above-fold primary art; lazy-load the rest with async decoding. Avoid layout shifts and unnecessary JS.
- Preserve sRGB, transparency and sharp glyphs. Strip unnecessary delivery metadata after confirming provenance is recorded elsewhere. Do not strip attribution obligations. Compare AVIF and WebP per asset; tiny pixel sheets may be smaller and cleaner as PNG.

These are engineering proposals, not measured performance results. No new dependency is required by the specification.

## Motion and accessibility

Default to a useful static state. Animation must have an intentional trigger, visible pause/stop control and a still fallback. Avoid continuous simultaneous character loops across the grid; activate at most one detailed scene. Keyboard focus should afford the same discovery as pointer hover without unexpectedly starting endless motion. Keep controls accessible on touch.

With `prefers-reduced-motion: reduce`, show the approved still, avoid automatic transitions and do not schedule sprite timers or preload video. Stop work when hidden/offscreen; resume deliberately. Retain exact source frame timing and one-shot behaviour rather than treating every animation as an infinite loop. Keep animations decorative (`aria-hidden`/empty alt) when adjacent text identifies the project; meaningful screenshot captions and status remain accessible HTML.

Screen galleries need keyboard-operable controls, visible focus, meaningful labels, contained zoom, escape/close behaviour and a return to the invoking control. Preserve native aspect ratios, text readability, colour contrast and 200%–400% reflow. No flashing or audio autoplay.

## Automated Visual Asset Pipeline — inspected integration

Existing sources in the public `automated` repository:

- `data/project-previews.json`: nine enabled website mappings. Defaults: 1440×900, 1500 ms wait, cropped viewport rather than full page, light theme unless overridden. The 404cache publication requests dark mode.
- `scripts/capture-project-previews.js`: Playwright Chromium, device scale 1, en-GB, UTC, reduced motion, font readiness and disabled animations/transitions; optional per-project wait selector, hidden selectors, viewport/theme/full-page overrides. Sharp emits WebP quality 85, effort 6.
- `generated/project-previews/manifest.json`: generation time **7 December 2026 13:30:38 UTC**. Successful captures can retain an old `capturedAt` when bytes are unchanged. There is no independent `lastCheckedAt`, so `capturedAt` is not necessarily the last run time.
- `.github/workflows/update-project-previews.yml`: weekly Monday 03:17 UTC and manual dispatch; its existing workflow commits/pushes changed captures to Automated. It was inspected, not triggered or edited.

| Approved entry | Existing pipeline slug | Manifest capture timestamp (UTC) | Preferred future role |
| --- | --- | --- | --- |
| 404cache / Infinite Curios | `404cache` | 29 Sep 2026 18:59:39 | Website gallery/fallback; curated identity leads |
| Hex Labs / Hex2 | `hex-labs` | 5 Oct 2026 10:29:20 | Hex Labs website view only; does not represent HEX |
| Virtual Stock Market | `virtual-stock-market` | 7 Dec 2026 13:30:27 | Useful actual game website view |
| Automated | `youtube-tracker` | 7 Dec 2026 13:30:29 | Dashboard capture; explicit alias to approved Automated entry |
| ClipSift | `clipsift` | 9 Nov 2026 11:35:52 | Product website view, distinct from native GUI |
| Get Optimized | `get-optimized` | 12 Oct 2026 10:52:48 | Learning-site view alongside book cover |
| Maintenance Goblin | `maintenance-goblin` | 29 Sep 2026 12:46:39 | Product website fallback; native dashboard preferred in gallery |
| Font Size Tweak Free | `font-size-tweak` | 7 Dec 2026 13:30:38 | Product website view; native app remains separate |

The ninth mapping, `astrogenesis`, is outside the approved collection. Its current status is failed with a retained old image. Do not add it to the new collection because it appears in this manifest. No useful existing mappings were found here for Pro, ZenPlay, Ember, AIIDE, Synthtax, Gregg or the workshop entries.

Current adamj.link already uses local-first images plus a remote image preflight/fallback in `scripts/main.js`. The projects page has remote enhancement hooks for `404cache`, `hex-labs` and `clipsift`. That code can fall back when the manifest/image fails, but it currently derives a cache version without rejecting a failed manifest entry. Preserve this system and address status/staleness handling only in a later authorised implementation.

Proposed integration: maintain an explicit project-ID-to-preview-slug adapter; give each entry a selected local poster. Only adopt a successfully decoded remote candidate after validating a successful manifest record, known slug and permitted host. Preserve local art on errors, missing entries or unusable bytes. Use a timeout/cancel strategy and a dated fallback policy; never infer a release status from capture success. Future ingestion could copy approved refreshed captures into a reviewed local export in a separate authorised workflow, avoiding runtime dependency on GitHub image availability. Do not silently download/replace local artwork on page load.

Use automation for public website/dashboard views. Use curated authentic art or native app captures for character projects, readable desktop controls, publishing work and private applications. Never point the capture pipeline at private accounts, creator data, licence screens or internal infrastructure. P01 leaves all configuration, workflow schedules, generated previews and integration code untouched.

## Reuse beyond adamj.link

Retain source/recipe/rights once; export role-specific variants for product sites, READMEs, release announcements and social placements. Store/retailer exports must follow their current platform requirements and separate approval gates when actually prepared. A 600×900 library capsule is not automatically a compliant Microsoft Store asset. Keep prices, release versions and time-sensitive claims in accessible content or separately versioned announcements, not permanent identity art.
