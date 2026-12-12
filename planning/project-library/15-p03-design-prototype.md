# P03 — High-fidelity Project Library prototype

10 December 2026 · `redesign/project-library` · **working local prototype, awaiting owner visual acceptance**.

The owner accepted the full 20-cover P02 collection as the creative direction and instructed that the art be preserved. P03 builds around those exact compositions. No covers were regenerated, redesigned, cropped or recoloured. Publication and production integration remain unauthorised.

Current review: the owner accepted the overall P03 direction and requested [P03.1 as a separate comparison](17-p031-visual-refinement.md). The owner subsequently selected B and this original prototype is now archived unchanged at `.local/project-library/archive/p03-original/`. Its screenshots and working files described below are historical locations within that archived directory.

## Review

The running owner-local prototype is at **http://127.0.0.1:43804/**. Its self-contained files are under `.local/project-library/p03/preview/`. The preview server binds only to loopback and serves an explicit allowlist from this generated preview folder. It does not serve the repository root, P01 evidence, P02 layers or private provenance.

To restart after the local process ends, run `.local/project-library/p03/serve.py` with Python. No dependency installation or build is required. The browser automation used the existing Playwright installation read-only and an isolated headless Edge session; no other project repository was edited.

## Layout and hierarchy

The shell retains the site's Inter typography, near-black/light surfaces, green accent and understated technical metadata. Individual cover art supplies most of the colour. A concise introduction leads into compact category controls and search.

- **Six flagships:** a single art-led desktop shelf, with Pro given slightly more width and an initial detail introduction. Tablet uses three columns; mobile uses two. Covers stay large enough to recognise.
- **Eight established projects:** a four-column desktop/tablet collection and two-column mobile grid, with readable names and qualified status below the art.
- **Six workshop projects:** a separate curated shelf with visible development states, not an implied release catalogue.
- **Legacy:** a compact expandable archive retains the four earlier destinations. The existing project index/build queue remains linked for other earlier experiments.

All covers retain natural 2:3 proportions with `object-fit: contain`. No image zoom or crop is applied on hover. Hover elevation is gentle; focus uses the site's green. Light mode preserves the same art rather than altering cover colours.

## Selection comparison and recommendation

Selecting a capsule opens an **inline detail panel immediately after its visual row**. It contains the name, concise purpose, category, qualified state, technologies and documented public destinations. Focus moves into the panel; Escape or Close restores the invoking capsule. Search and category controls operate across all twenty entries, with result announcements and an empty/reset state.

Each panel also offers **More about this project**, opening a separate hash-based detail view. This provides a directly addressable comparison without introducing production routes or a router dependency. Back returns to the library and restores the invoking card. It uses the same accepted cover and project data.

**Recommend inline selection as the default:** it keeps the visitor in the collection and makes quick comparisons easy. The separate view is useful when a project has enough approved screenshots, documentation or media to justify deeper browsing. No fake screenshots, empty media frames, character animation, automatic publishing or invented product metrics were added. A later media region can follow the detail introduction once actual content is selected and cleared.

## Screenshots

Full-page captures are stored at `.local/project-library/p03/screenshots/`:

| Viewport | Library | Additional captures |
| --- | --- | --- |
| 1440 × 1000 desktop | `desktop-dark.png`, `desktop-light.png` | `desktop-selection.png`, `desktop-detail-view.png` |
| 1024 × 900 tablet | `tablet-dark.png`, `tablet-light.png` | `tablet-selection.png`, `tablet-detail-view.png` |
| 390 × 844 mobile | `mobile-dark.png`, `mobile-light.png` | `mobile-selection.png`, `mobile-detail-view.png` |

Desktop, tablet, mobile, light-theme and separate-detail captures were visually inspected. The review corrected detail-image sizing and focus preservation during layout changes. Final browser validation passes **65/65 checks**, including 6/8/6 membership, decoded images, aspect ratio, overflow, filters/search, empty/reset states, keyboard focus, return navigation, reduced motion, theme switching, legacy access and image-error fallback. A separate touch check passes selection, closing and filtering. No console or script errors remain in the tested flows.

## Asset use and loading

The prototype copies only **60 existing composite WebP previews**: 240/300/600 pixels for each of twenty entries, totalling **1,305,314 bytes**. Every copy matches its accepted P02 source hash. Original masters, layers, private records and uncleared workshop material remain outside the served set. One local variable Inter Latin WOFF2 adds **48,368 bytes**, with its OFL included. There are no external runtime requests or frontend dependencies.

Initial local measurements, at device pixel ratio 1 and without scrolling or forcing lazy images:

| Viewport | Images initially requested | Image bytes | All subresource bytes |
| --- | --- | --- | --- |
| 1440 desktop | 14 | 425,390 | 504,793 |
| 390 mobile | 6 | 75,582 | 154,985 |

These are local loading observations, not field performance or Core Web Vitals results. High-density devices and real network conditions remain P07 work.

For later public integration, recommend **40 WebPs**, reusing the existing 300/600-pixel variants: **1,093,630 bytes total**, plus the local font and licence. Retain an optional 240-pixel tier only if device testing shows a useful saving. The [proposed asset manifest](16-p03-proposed-assets.json) records relative future destinations, dimensions, byte sizes and accepted hashes. It is a recommendation; no public asset directory or website files were created. Continue lazy loading offscreen art, and load future screenshot/media detail content only when requested.

## Evidence and remaining refinements

All **24 documented public project destinations returned successful HTTP responses** during the check. Names, technology lists and qualified release/development states derive from P01's evidence; HTTP success does not exercise purchases, downloads or native applications. Private repositories have no source links. Missing public destinations remain absent rather than fabricated. Offline Knowledge USB correctly describes the Windows MVP, not the historical bootable-Linux plan. Hex Labs and HEX remain distinct within the grouped entry.

Artifact validation passes **473/473 checks**: all twenty existing cover/layer sets and 107 tracked non-planning files remain byte-identical; copied media hashes match; screenshot deliverables exist; runtime data excludes private source locations. Requests for traversal paths, private records and directory listings return 404. The Git HEAD observed at task start remains unchanged. Existing P02 work had been committed before this task began; P03 performed no commit, push, merge or deployment.

Before P04, review the overall shelf scale, initial Pro emphasis and preference for inline selection. Resolve the 404cache naming and Hex Labs/Hex2 grouping for public navigation, finalise public-facing copy/status and asset rights, and select any genuine detail media. Later implementation should preserve the site's theme, contact/activity systems and legacy links. A screen-reader review, broader zoom/reflow checks, real-device testing and production performance/accessibility audits remain later gates; the prototype checks do not claim to replace them.

P03 stops here for visual acceptance. Production `projects/index.html`, shared CSS/JS, public assets and other repositories remain unchanged. Elma and Squish are static.
