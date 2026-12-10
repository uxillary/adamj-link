# P05 — Living artwork and character animation prototypes

10 December 2026 · `redesign/project-library` · **Prototype evidence, subsequently owner accepted.** The owner approved the animations and retained/random options, and requested Ember's core alignment correction. [Accepted integration](21-p05-accepted-integration.md) records the current implementation. Payloads and unchanged-art assertions below describe the original pre-correction prototype pass; originals remain archived unchanged.

The P05 brief explicitly accepts P04's integrated library, shared foundations and authoritative catalogue. This pass prepares authentic Elma and Ember/Squish motion around the unchanged accepted covers. The other eighteen projects, homepage, source repositories and Automated workflows are outside the animation scope.

## Owner comparison

Open **http://127.0.0.1:43808/**. Each project has the same accepted artwork in four presentations:

| Treatment | Character | Environment |
| --- | --- | --- |
| Static | Complete original accepted poster | Original accepted poster |
| A — Gentle | Authentic source idle sequence/timing | Independent layers stay still |
| B — Living | Same authentic sequence | Restrained source-layer illumination; Ember's existing specks drift only 3 logical pixels |
| C — Expressive | Same authentic sequence | A stronger but slow light envelope; Elma's aperture moves 3 logical pixels, Ember's existing specks move 8 |

Hover explores temporarily. Play selects one preview; another hover cannot steal it. Pause holds the current frame/phase, Resume continues, and Static restores the complete original cover. Keyboard and touch use the same labelled controls. Elma's clip selector also compares the original working strip. No audio is present. Reduced motion keeps all previews static.

The server binds to loopback, serves an explicit allowlist, and exposes neither the repository nor private provenance/source layers outside the selected preview derivatives. Restart with `node .local/project-library/p05/serve.cjs`. The integrated P04 library remains at http://127.0.0.1:43807/projects and still uses static media.

## Recommendations

**Elma: B — Living, idle by default.** The original idle already supplies a readable blink and subtle movement; a small green light envelope is enough. Working is authentic and available for review, but its laptop changes the visual weight and occupies a wider native footprint. Consider it as an intentional detail/selected-project state rather than the default shelf animation. C is a useful upper-bound comparison, with no additional character motion.

**Ember: B — Living, original idle sequence.** The held source frames make Squish feel alive without accelerating the character. Gentle crystal/warmth changes and the existing sparse embers support the tiny-world effect. C adds only bounded source-particle movement; it does not pan the architecture or introduce bloom.

Tending is **not** forced into this cover. The native workshop action depends on its original crystal/contact geometry, whereas the accepted capsule enlarges Squish at the centre of a separately cropped room. Repositioning the character or crystal to fake contact would break the approved composition. No new pose or replacement character was made.

These were the prototype recommendations. The pass stopped for acceptance; the owner subsequently approved the animations and retained/random options. The later [integration record](21-p05-accepted-integration.md) supersedes that stop gate.

## Shared foundation and contract

- `scripts/living-artwork.js`: one opt-in controller for both projects and future homepage surfaces. It handles original strip geometry/sequences, ordered layers, lazy decoding, single ownership, hover/explicit activation, pause/resume, visibility, reduced motion, failure and disposal.
- `styles/living-artwork.css`: decorative, non-intercepting layer stage, crisp native character canvas, bounded environmental effects and reduced-motion CSS fallback.
- [20-p05-motion-candidates.json](20-p05-motion-candidates.json): versioned candidate media configurations, geometry, timing, effects, derivative hashes and byte sizes. Paths resolve only in the private preview.
- [Shared player contract and reuse example](../../docs/living-artwork.md), with [design-system update](../../docs/design-system.md).

The preview copies the authoritative project records and adds candidate `media.motion` objects to those in-memory/private copies. It does not change `data/projects.json`, the generator/template, `projects/index.html`, existing component/token CSS, public assets or the homepage. Production motion fields stay `null`; neither production page imports the new player. Future homepage work can pass the same project ID, metadata, cover, accent, media configuration and controller after acceptance, without duplicate descriptions/assets or a second engine.

## Asset provenance and registration

All artwork is existing selected material. No image generation, character invention, cover repaint, source-repository edit or public motion export occurred.

| Source | Use |
| --- | --- |
| P01 `aiide-elma-03`, original `Elma.tsx` and sprite CSS | Native 800×100 idle strip; eight 100×100 cells, 300ms each, 2.4s loop |
| P01 `aiide-elma-04`, same original runtime | Native working strip; eight 100×100 cells, 200ms each, 1.6s loop |
| P01 `ember-05`, accepted `workshopScene.json` and `LivingCore.tsx` | Native 160×32 idle strip; five 32×32 cells; sequence `[0,0,0,1,1,2,2,1,3,3,2,4,4,3,2,1]` at 500ms, 8s loop |
| Accepted P02 Elma layers | Exact aperture, green light, focus details, typography and fixed character shadow |
| Accepted Ember R02 layers | Exact accepted Foundry, revised accepted industrial typography, crystal, warmth, sparse embers and fixed shadow |

Padded native cells retain stable registration. Elma uses logical origin `(106,294)` and 4× integer source scale; Squish `(156,311)` and 9×. The original alpha-trimmed first pose plus its original shadow is reconstructed exactly from these coordinates. Both reconstructed actor layers and both recomposed 600×900 masters are pixel-identical to their accepted PNG sources. Lossless WebP exports also pass decoded-pixel comparison on black and white. The untouched accepted WebP remains the static/failure poster at all times; no original silhouette remains beneath an animated sprite inside the replacement stage.

Detailed absolute source locations, original/derivative hashes, extraction recipes, source-state checks and registration proofs stay ignored in `.local/project-library/p05/provenance-private.json` and adjacent local records. Source assets/implementations are inspected read-only; Elma uses the preserved original runtime implementation, not guessed GIF timing or newer unrelated poses.

## Measured assets and runtime

| Optional payload | Bytes |
| --- | ---: |
| Elma idle scene, seven lossless files | 140,184 |
| Optional Elma working strip, loaded only when requested | 86,836 |
| Ember idle scene, eight lossless files | 187,136 |
| Both idle scenes | 327,320 |
| Entire private motion family, sixteen files | **414,156** |

Cold static, no-JavaScript and reduced-motion loads request **zero optional motion bytes**. Explicit activation/hover loads the selected scene. Treatments share the same decoded sources; switching A/B/C causes no additional same-project requests. A measured cold session through both idle scenes and working requested exactly sixteen optional resources, with 414,156 response-body bytes. HTTP headers are additional. No dependencies were installed.

Local headless Edge measurements, 1440×1050, one B preview at a time:

| Eight-second sample | Sprite timer callbacks | Browser task time | Script time | Layouts |
| --- | ---: | ---: | ---: | ---: |
| Elma idle playing | 27 | 12.48ms | 2.01ms | 0 |
| Elma paused | 0 | 1.21ms | 0ms | 0 |
| Squish idle playing | 16 | 6.31ms | 0.79ms | 0 |
| Squish paused | 0 | 6.16ms | 0ms | 0 |

Paused elapsed phase did not advance. One small native canvas is redrawn at source frame boundaries, with no permanent animation-frame loop. Environmental CSS animations pause with the controller. Heap observations were about 2.3–3.25MB for script state; that excludes image/GPU memory. The full set's decoded source pixels represent about 28.74MB before browser/cache/compositor overhead; initial intent loads only one scene. These are local browser measurements, not field CPU, power or GPU-memory guarantees. Physical-device energy/paint behaviour remains a later check.

## Verification and actual visual review

**92/92 real-browser checks pass** across 1440, 1024, 390 and 320px: Static/A/B/C availability, unloaded initial motion, geometry/reflow, stable layout, pixel rendering, pause/resume phase, full-poster stop, keyboard/touch, one active preview, shared themes, cached reuse, still Gentle environment, temporary hover/explicit ownership, offscreen suspension/resume of both character and environmental phases, working-clip switching, original 200ms working cadence, live/cold reduced motion, no-JavaScript fallbacks, network/dimension failure, stop/replay during loading, and absence of JavaScript errors/audio/video surfaces.

Tab suspension/restoration is tested through the native `visibilitychange` listener with a controlled `document.hidden` value in the real browser. An additional headless window-minimize experiment continued to report `visible`, so it cannot establish physical OS backgrounding behaviour. Offscreen and reduced-motion tests use actual browser observation/media emulation. Physical tab/background energy behaviour and assistive-technology review remain explicit limitations rather than claimed device results.

Actual browser captures include dark desktop playback, Elma's closed-eye idle and laptop-working poses, Squish's different idle frames, and mobile light active/static comparisons. The working interactive preview is the playback deliverable. Local captures/filmstrips, full-size viewport evidence, browser scripts and `validation.json` / `performance.json` remain ignored under `.local/project-library/p05/`. The optional Playwright video encoder is absent; no encoder was installed merely to make a recording.

All twenty approved cover files and P04 runtime files are unchanged. Original P02 layers and selected source records retain their hashes. The homepage and Automated workflows are unchanged. P05 performed no commit, push, merge or deployment. P06 has not started, and full-library motion integration awaits owner visual acceptance.
