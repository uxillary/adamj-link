# H02 — Accepted B homepage integration

11 December 2026 · `redesign/project-library` · **OWNER ACCEPTED — 11 December 2026. P08 release preparation authorised; no commit, push, merge or deployment.**

The owner selected the complete B / Living Creative Hub direction and authorised H02: “I like B, lets go with that and continue to H02 plz”. This is the accepted B composition, not another creative variation. [H01's comparison](http://127.0.0.1:43812/) and the original site remain preserved. The complete pre-H02 working tree is archived in ignored `.local/homepage/h02/accepted-h01.zip`, with hashes and the acceptance record alongside it.

## Review the actual website

- [Integrated homepage](http://127.0.0.1:43807/) · [Projects](http://127.0.0.1:43807/projects)
- [About](http://127.0.0.1:43807/about.html) · [Contact](http://127.0.0.1:43807/contact.html)
- [Accepted B reference](http://127.0.0.1:43812/b/) · [Original homepage](http://127.0.0.1:43812/baseline/)

The H01 server now reads its shared resources from an immutable P07 snapshot. Its original extraction inputs are also retained in the isolated prototype sources, so updating the real homepage does not change the accepted comparison. The current website preview has live read-only metrics/writing, but contact delivery and analytics transmission are disabled. Production handlers and tracking markup remain intact in the repository.

## What changed

The real homepage now carries B's personal introduction, character stage, compact activity, landscape alpha showcase, currently-building collection, writing/book treatment and contact form. It uses the exact approved covers, corrected Ember core, motion settings and framing. Browser comparisons confirm the hero, artwork stage, activity, release, building and writing dimensions/type/spacing match B at 1440, 820 and 390px. Prototype review banners and the local-only form notice are removed from production HTML.

The accepted header, footer and SVG utilities are shared across all eight pages. Projects' main HTML is identical to P07, as is the main HTML on all six secondary pages. No gallery, filter, capsule layout or secondary-page content was redesigned. The shell retains all seven social/five legal destinations and adds B's readable Projects/Writing/Portfolio/contact navigation. Theme storage/controller and the Play-above-arrow arrangement remain consistent.

The shell review exposed pre-existing low-contrast secondary breadcrumbs, notes, form labels and light-theme eyebrow text. Only those text colours and relevant hover colours were moved to existing readable theme tokens. Their geometry/content is unchanged. Normal-height B layouts are preserved; at very short viewport heights, the header scrolls with the document and extra footer clearance keeps utilities from fully hiding keyboard targets. The library's keyboard utility-clearance policy now lives once in `main.js`, shared by Home and secondary pages.

## Sources and reuse

- `homepage/homepage.template.html` owns the approved static composition, metadata, form and shared shell markup. `scripts/build-homepage.mjs` resolves project-backed sections into `index.html`; there is no browser-side project-catalogue fetch or new framework.
- `data/homepage.json` holds ordered canonical IDs. Names, descriptions, status, links, accents and all media come from `data/projects.json`. ClipSift gains verified `lifecycle.phase` / `release.version`, `publishedAt`, `url`; Get Optimized gains its existing `publication.purchaseUrl`. These optional fields do not change library presentation. The build checks that the alpha release destination agrees with its existing catalogue link.
- `styles/homepage.css` is scoped to `.homepage-page`, using `:where()` to preserve the accepted cascade specificity. `styles/site-shell.css` owns the shared shell. Token values are unchanged. The approved Inter subset and OFL licence are delivered from `public/fonts/`; no project artwork or motion derivative is added.
- `scripts/sync-site-shell.mjs` propagates the generated homepage shell to existing secondary pages; the existing Projects generator extracts the same shell. The homepage remains the single shell authority. No runtime HTML includes or parallel theme system are introduced.
- `scripts/homepage.js` owns homepage selection/Play controls and intent-only video mounting. It imports the unchanged `LivingArtworkController`; all timing, pixels, layers, decode/failure handling and suspension remain in that shared engine. The YouTube ID is resolved from the canonical walkthrough link.

Regenerate and check in this order:

```powershell
node scripts/build-homepage.mjs
node scripts/sync-site-shell.mjs
node scripts/build-project-library.mjs
node scripts/build-homepage.mjs --check
node scripts/sync-site-shell.mjs --check
node scripts/build-project-library.mjs --check
```

For future curation, change IDs rather than copying project copy/artwork. Release chronology still requires verified lifecycle facts; the accepted page is a curated showcase, not an automatic release feed.

## Playback and fallback

Each new document starts static. One Play/Pause utility controls four Elma/Ember placements, with at most one detailed scene playing. The same retained treatment/clip/Random preferences and catalogue defaults apply. Pause holds its frame; offscreen/hidden/reduced-motion scenes suspend. Re-enabling the motion preference does not autoplay. No sprite or video player is requested on arrival. The remaining eighteen projects are static.

Independent `media.motion.enabled:false` reversals were built and exercised in a scratch fixture for Ember, Elma and both together. Disabled projects retain complete linked posters; the other character remains available; disabling both hides Play. The actual catalogue is not mutated by that test. Without JavaScript, the new character selection buttons are disabled without dimming the artwork, their title links work, the form stays safely gated and direct contact remains available. Failed cover/sprite/data states retain named fallbacks.

The published walkthrough remains an ordinary external link until intent. Its dialog loads a non-autoplay player, includes Close controls before and after it, contains parent-document Tab boundaries, removes the frame on close and restores the invoking link. Keyboard traversal into an interactive frame and back to Close was verified. Escape is qualified on parent dialog controls; a focused third-party player can consume Escape, so closing directly from inside YouTube is not guaranteed. The explicit Close controls and external YouTube route remain available. Genuine player/assistive-technology behaviour is a manual review item.

## Qualification

**351/351 functional/fallback checks pass:** 33 homepage integration, 19 fallback/reflow, 107 library controls, 170 gallery/discovery/deep-link and 22 final CSP/live-data/theme/reversal checks. Contact success/error/retry responses are intercepted; no message was sent.

**38 axe-core scans report zero WCAG A/AA/2.1 AA violations** across the eight pages, both themes, desktop/mobile, Home/Projects tablet and expanded homepage activity/challenge states. Scanning is not genuine spoken screen-reader verification.

**28 paired content regressions pass** against the P07 snapshot: library plus six secondary pages, desktop/mobile and dark/light. Visible geometry, typography and remaining sampled styles match; the documented secondary label-colour corrections are intentional exceptions. Hidden zero-sized nodes are excluded from geometry comparisons; all seven main HTML regions are independently hash-identical.

**20 genuine browser-zoom combinations pass**, using the browser zoom API at 200%/400% and reading back factors 2/4. Home, Projects, Pro's gallery, About and Contact reflow without page/dialog overflow. Dialog keyboard exit/return focus passes. Sixty-five homepage Tab stops per theme/zoom combination find no target fully hidden by header/utilities. Large artwork/rows can still partly intersect floating utilities in the shortest viewport; no claim of all surfaces being wholly clear is made.

The local security-header mirror reports no CSP violations for real initial content or the on-demand walkthrough fixture. All real metric/feed sources load. Cross-tab theme synchronisation reaches an already-open Projects page. No initial sprite, gallery, YouTube or analytics request is observed in the safe preview.

## Performance sample

Cold Edge/CDP, DPR 1, normal lazy loading; 1440×960 / 390×960. Analytics is suppressed in both local comparisons; production tracking markup is retained. These are local uncompressed samples, not field metrics, throttled-mobile results or Cloudflare cache certification.

| Measurement | Original homepage | Integrated B |
| --- | ---: | ---: |
| Desktop transfer | 2,242,185 B | 319,169 B (about 86% lower) |
| Mobile transfer | 2,242,659 B | 306,903 B (about 86% lower) |
| Desktop non-input layout shift | 0.00007 | 0.00044 |
| Mobile non-input layout shift | 0.00023 | 0.00221 |

The homepage uses no Tailwind/Font Awesome runtime delivery; legacy pages retain their existing dependencies. No cover quality is reduced. The only added public resource family is the same approved Inter font (48,368 B) and its licence (4,377 B). Explicit Ember Play requests 176,180 B of existing cleared media. A three-second sample records approximately 0.35ms script / 4.03ms total task time, zero layouts and advancing frames. Paused/static samples record zero script time and unchanged frames. GPU/energy costs require device measurement.

## Evidence and preservation

- Homepage [desktop dark](evidence/h02/home-desktop-dark.webp) / [light](evidence/h02/home-desktop-light.webp), [tablet dark](evidence/h02/home-tablet-dark.webp) / [light](evidence/h02/home-tablet-light.webp), [mobile dark](evidence/h02/home-mobile-dark.webp) / [light](evidence/h02/home-mobile-light.webp).
- Shared shell on Projects [desktop](evidence/h02/projects-desktop-dark.webp) / [mobile light](evidence/h02/projects-mobile-light.webp); [About mobile light](evidence/h02/about-mobile-light.webp); [Contact challenge](evidence/h02/home-challenge-light.webp).
- Genuine [200% zoom](evidence/h02/zoom-home-2-dark.webp) / [400% zoom](evidence/h02/zoom-home-4-light.webp); [integrated artwork](evidence/h02/home-motion.webp); [walkthrough dialog](evidence/h02/home-walkthrough.webp).

All twenty project identities/descriptions/status/actions/media, all pre-existing public files including the 95 Project Library media, shared tokens, sprite engine, gallery/discovery code, backend handlers and Automated workflows are preserved. The only catalogue additions are the two optional facts above. Library JavaScript changes only by moving its keyboard utility-clearance handler into the shared controller. No source project repository was modified; no capsule art was regenerated.

Remaining: owner acceptance of the integrated website, genuine screen-reader reading, physical touch/rotation/background/lock/unlock, real embedded-player keyboard/assistive-technology review, and later deployed CSP/cache/font/slow-network/contact delivery checks. The inherited P07 manual items remain pending. **Stop for owner review; commits, pushes, merges and deployment still require explicit approval.**

## Subsequent owner acceptance

The owner confirmed “looks good, i approve H02. lets continue to the next stage plz”. [P08 release preparation](../release/P08-release-readiness.md) now preserves this approved version; the owner explicitly excluded the separate concurrent contact-verification work. Manual/device/provider checks remain pending and publication remains separately gated.
