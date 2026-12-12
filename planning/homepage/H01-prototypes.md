# H01 — Homepage direction review

11 December 2026 · `redesign/project-library` · **OWNER ACCEPTED — B / Living Creative Hub selected; H02 authorised, 11 December 2026.**

The owner explicitly accepted P07 and authorised H01: “Yes — accept P07 and proceed with H01”. P07's genuine screen-reader, physical-device and deployed-service checks remain outstanding. The accepted working tree was archived before exploration in ignored `.local/homepage/h01/accepted-p07.zip`, with file hashes and the acceptance record alongside it.

## Open the comparison

- [Side-by-side gallery](http://127.0.0.1:43812/) — switch 1440/820/390px viewports, dark/light and either pane's direction, including the baseline.
- [A — Editorial Creative Studio](http://127.0.0.1:43812/a/) · [B — Living Creative Hub](http://127.0.0.1:43812/b/)
- [Existing homepage](http://127.0.0.1:43812/baseline/) · [Accepted Project Library](http://127.0.0.1:43807/projects)

Each iframe is an actual responsive browser viewport scaled to fit, with independent scrolling. Open full size to assess type and interaction. [Reproducible prototype sources and start instructions](prototype-h01/README.md) are outside production directories. The current server runs identical sources from ignored `.local/homepage/h01/`. It binds to loopback only.

## Existing-homepage audit

| Existing area | Finding and prototype treatment |
| --- | --- |
| Personal introduction | Preserve creative digital developer identity, Fife location, creating since 2015 and collaboration/contact routes. Replace the crowded introduction with one personal statement and two primary routes: work and contact. |
| Metrics | Seven real counters compete with an extensive activity dashboard. Promote lifetime contributions, released-app downloads and published videos; retain views, annual contributions, blog total, subscribers and the full refreshable activity log in a native disclosure. No invented totals. |
| Recently shipped | ClipSift has repeated source/walkthrough actions and an inline player. Present one landscape editorial story, with its portrait artwork intact, a qualified alpha action, on-demand walkthrough and compact website/source/detail links. |
| Featured/upcoming projects | The current page does not render a build queue; the unused `UPCOMING_PROJECTS` array is not authoritative. Use explicit curated catalogue IDs for three currently-building projects and two compact additional destinations. Do not repeat all twenty library cards. |
| Writing/creative activity | Preserve the live three-post 404cache feed, refresh/loading/empty/error states, Get Optimized and its existing Amazon destination. Add routes to the existing Pure Scottish and EP-series library records, without exposing held interiors/audio. |
| Contact | Preserve email, telephone, WhatsApp, Portfolio, the real form, human-check gate and retry/success handling. Remove technical protocol language from the introduction; keep the form visually quiet. |
| Shell/theme | Keep every useful social/legal destination. Prototype a smaller authentic mark, readable navigation, a more personal footer and the accepted floating Play/Pause position. Retain the same theme key and tokens. |
| Delivery | The current homepage loads legacy CDN styling/icons and a large header logo. The concepts use the approved small mark, existing SVG icons and the same Inter subset; no new framework, third-party font request or replacement theme system. Production delivery is unchanged. |

## The two compositions and recommendation

**A** is narrower and more typographic: neutral headline, smaller staggered artwork shelf, restrained light and an open landscape release treatment. **B** is wider, with a mint headline, larger character-led stage, stronger project light and a more substantial release showcase. Below the hero, both retain a calm editorial sequence instead of accumulating unrelated panels.

Both contain the same verified copy, facts, canonical project records and approved art. The comparison is about presentation. The primary journey is **personal identity → evidence of activity → released work → active workshop → writing → contact**.

**Recommend B's hero and artwork scale with the quieter editorial rhythm shared below it.** It communicates the breadth and personality of Adam's work before the visitor opens the library. Keep the current default static/Play behaviour: motion should reward intent, rather than compete with the introduction. A remains a complete viable choice; the owner may select A, B, a bounded combination or retain the existing homepage.

ClipSift is explicitly **v0.1.0 public alpha**, released **13 September 2026**, supported by the [published release record](https://github.com/uxillary/clipsift/releases/tag/v0.1.0), the existing inventory and P07 verification. “Recently shipped” is a curated editorial label, not a chronological feed. The prototype-only curation stores that dated reference; H02 should move approved release facts into a structured canonical lifecycle field before adding automatic ordering. Names, descriptions, status, links, artwork and motion are read directly from `data/projects.json`.

## Visual evidence

Real Edge captures, reviewed by the assistant. The static evidence uses reduced motion and fully decoded covers; it does not represent normal lazy-loading transfer. Each image shows the complete composition.

| View | A dark / light | B dark / light |
| --- | --- | --- |
| Desktop 1440px | [Dark](evidence/h01/a-desktop-dark.webp) · [Light](evidence/h01/a-desktop-light.webp) | [Dark](evidence/h01/b-desktop-dark.webp) · [Light](evidence/h01/b-desktop-light.webp) |
| Tablet 820px | [Dark](evidence/h01/a-tablet-dark.webp) · [Light](evidence/h01/a-tablet-light.webp) | [Dark](evidence/h01/b-tablet-dark.webp) · [Light](evidence/h01/b-tablet-light.webp) |
| Mobile 390px | [Dark](evidence/h01/a-mobile-dark.webp) · [Light](evidence/h01/a-mobile-light.webp) | [Dark](evidence/h01/b-mobile-dark.webp) · [Light](evidence/h01/b-mobile-light.webp) |

[Comparison desktop](evidence/h01/comparison-desktop.webp) · [Comparison mobile/light](evidence/h01/comparison-mobile-light.webp) · [Existing desktop](evidence/h01/baseline-desktop-dark.webp) · [Existing mobile](evidence/h01/baseline-mobile-dark.webp) · [Approved Ember motion in context](evidence/h01/b-motion-hero.webp) · [Expanded activity](evidence/h01/b-activity-expanded.webp) · [Contact challenge](evidence/h01/b-contact-challenge.webp).

Review corrected two concrete issues: captions/links crowded the hero stage, and B's decorative light extended past the mobile gutter. Caption space is now reserved and mobile light stays within the viewport. Tablet activity copy also retains spaces when its line break is removed. Portrait covers remain uncropped at native 2:3 proportions.

## Functionality, accessibility and performance

**92/92 interaction/fallback checks pass**, covering both concepts: seven original counter hooks, feed/refresh, activity disclosure, real human-check UI, mocked form error/retry/success, shared theme persistence, native walkthrough dialog/Escape/return focus, keyboard/touch artwork selection, one-scene ownership, Pause, offscreen/document-hidden suspension, live reduced motion, static visits despite old autoplay preferences, failed sprites/covers, unavailable metrics/feed, no-JavaScript routes and private-file isolation.

**14 axe-core 4.10.3 scans report zero WCAG A/AA/2.1 AA violations**: twelve responsive/theme combinations plus both expanded activity/challenge states. No horizontal page overflow at 320, 390, 820 or 1440px. These automated checks do not certify genuine screen-reader speech or physical-device behaviour. Document-hidden suspension was exercised with a controlled visibility event; real phone/tablet backgrounding and lock/unlock remain outstanding.

The unchanged `LivingArtworkController` handles all four Elma/Ember placements in each page. Only one detailed scene plays; selecting one transfers ownership. Artwork is static on each visit, with the single floating Play/Pause above Back to top. Saved treatment/clip/Random choices are retained; no settings dropdown returns. Static posters remain complete when motion is disabled, reduced or fails. No sprite or YouTube player is downloaded before intent. The walkthrough opens without autoplay and is removed on close.

Cold local Edge/CDP samples at DPR 1, normal lazy loading, 1440×960 or 390×960, with public data responses and cross-origin transfer included:

| Sample | Existing homepage | A | B |
| --- | ---: | ---: | ---: |
| Desktop transfer | 2,431,513 B | 301,570 B | 301,415 B |
| Mobile transfer | 2,431,314 B | 289,180 B | 289,167 B |
| Desktop non-input layout shift | 0.0029 | 0 | 0 |
| Mobile non-input layout shift | 0.0095 | 0 | 0 |

These are preview samples, not deployed field metrics or a throttled-mobile guarantee. The main savings come from removing legacy styling/icon delivery in the isolated prototype and using the already-approved small mark. No new project media was created. Explicit Ember Play requests **176,180 B** of existing approved layers/sprite. A three-second sample measured **0.40ms script / 4.74ms total task time**, zero layouts and advancing frames; paused/static samples had zero script time and unchanged frames. Device/GPU cost and production caching still need later qualification.

Local review does **not** increment production views: the preview translates requests into read-only global GETs. It invokes the existing writing handler, with a small local cache. Contact delivery always returns an honest local-preview 503; success/error browser wiring is tested with intercepted responses, and **no message was sent**. Real email/telephone destinations remain available. Live provider delivery needs a separately authorised later test.

## Shared shell and integration plan

1. Choose the composition and approve its exact header/footer treatment. The proposed shell remains prototype-only.
2. Keep the same brand tokens, theme storage/controller and utility order. Use the small authentic mark, readable mobile navigation and the same seven social/five legal destinations. Avoid adding another navigation or theme implementation per page.
3. During separately authorised H02 integration, update the existing shared shell source/extraction deliberately, regenerate Projects, then compare Home, Projects and every secondary page in both themes and mobile/desktop. Do not independently paste a second header/footer into Projects.
4. Keep homepage curation as ordered IDs. Add verified lifecycle facts to the canonical catalogue where needed. Reuse existing cover/srcset, accents, compact destinations and **one** shared artwork controller. The page owns composition and selection policy; the shared player owns sprite loading, geometry, clocks and suspension.
5. Preserve original counter/feed/form controllers and backend/workflow configuration. Retain loading/error/cache states, global-view/local-fallback labelling and accessible human-check validation. Remove dead legacy presentation only after confirming it has no other consumer.

The [design system](../../docs/design-system.md) records the reusable boundaries. H01 does not extract speculative global components or migrate the accepted site's architecture.

## Preservation and remaining gate

Hashes confirm the existing homepage, Projects HTML, all twenty project records/covers, public media, shared CSS/JavaScript, backend handlers, secondary pages and `.github` workflows remain identical to the accepted pre-H01 working tree. Only planning/documentation and isolated prototype/evidence files are added or updated. Prototype source generation reproduces the live A/B pages exactly. No source project repository was changed; no art was regenerated; no commit, push, merge or deployment was performed.

Outstanding: owner visual choice; genuine screen-reader reading; physical touch/rotation/background/lock tests; high-density devices and genuine zoom qualification for the selected integrated homepage; deployed CSP/cache/font/slow-network/contact delivery. Existing P07 manual items remain recorded as pending. This gate was subsequently satisfied: **“I like B, lets go with that and continue to H02 plz”**. [H02 integration](H02-integration.md) records the resulting implementation and remaining review. The prototype results above remain the historical H01 record.
