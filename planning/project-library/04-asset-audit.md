# P01 visual asset audit

10 December 2026. Review covers authentic existing media. No replacement artwork, fabricated screenshot or product prototype was created.

## Scope and evidence

The first-party local metadata inventory contains 2,194 media files across the scoped collection. An embedded Python runtime's stock icons were excluded from the final count. The scan excludes dependencies, model caches, secret-bearing directories, large builds and audio collections. Selected remote GitHub files add missing project artwork and newer approved Pro branding.

The curated catalogue contains **98 records: 93 actual media candidates and five explicit missing-project records**. Metadata includes file size, dimensions, aspect ratio, alpha information, encoded animation frame count/duration and logical sprite cells where relevant. Unknowns stay null. An ordinary PNG sprite strip has one encoded image but multiple logical frames; these are separate fields. Full scan and private paths remain ignored; the tracked catalogue is sanitised.

Representative stills/first cells were inspected on project contact sheets. This establishes visual identity and composition potential, not full animation playback, tiny-text legibility at every size or sensitive-pixel clearance. Public source availability is not the same as permission to publish screenshot subjects, creator work or every experimental image. Nothing in the catalogue is automatically cleared for public display.

## Flagship recommendations

| Project | Strongest authentic candidates | Suggested treatment | Qualification |
| --- | --- | --- | --- |
| Font Size Tweak Pro | `font-size-tweak-pro-16` high-resolution approved orbital original; `-11` small symbol; `-12`/`-13` dark/light wordmarks; `-14`/`-17` approved waves; `-18` genuine Home; `-19` composition | Orbit/wave capsule with restrained type; neutral application gallery alongside it | Identity approval is settled. Use the original for large art; `-11` is only 128×77. Exact screenshot/composition and release selection remain pending. Four-pane `-01`–`-03` are superseded; `-20` is an unsuitable Store placeholder. |
| ZenPlay | `zenplay-01`–`-08` game icons; `-09` Sudoku phone, `-10` Mahjong large targets, `-11` large-print Solitaire, `-12` Classic desktop | An inviting game collection with real mobile and desktop views | Icons form a strong family. Preserve readable games at native ratios. Heritage `-14`–`-17` and its gameplay view `-13` await owner visual acceptance. |
| Ember | `ember-01` accepted Foundry fallback; `-02`/`-03` room layers; `-05`–`-08` validated Squish clips; `-11` app icon | Warm, small pixel workshop with character activity, framed by the adamj.link shell | Scene/character approval is evidenced. Original reference `-04` and decorative concepts `-12` are not a blanket approval. Historical development screenshot `-10` needs a current replacement later. |
| AIIDE / Elma | `aiide-elma-03` idle and `-04` working runtime strips; `-05` original idle GIF; `-01`/`-02` identity references | Faithful green character beside a controlled, small app view | Use actual runtime artwork. Character boards contain labels and multiple expressions, so they are reference sheets, not finished capsules. Screenshot `-07` is historical development evidence. |
| Maintenance Goblin | `maintenance-goblin-01` app icon; `-02`/`-03` native captures | Green Goblin identity plus a readable dashboard detail | ICO yields a transparent Goblin head but includes small wording. A separate larger mascot master was not found. Existing captures have hardware/log detail and must be cleared before reuse. |
| ClipSift | `clipsift-01` teal symbol; `-02` GUI capture; `-03` published walkthrough thumbnail; `-04` automated website view | Teal product-led capsule and native GUI gallery, with an opt-in walkthrough | Thumbnail is promotional artwork, not a native screenshot; its PNG exceeds 2 MB. GUI evidence contains CCTV imagery and paths. Review subject/content privacy before public use. |

### Font Size Tweak Pro provenance and maturity

The local checkout contains older four-pane branding. A newer remote branch contains the explicitly owner-approved orbital Aa identity, selected original transparent mark, dark/light wordmarks and blue/violet promotional background. Its approval record says the four-pane identity must not return. It also specifies neutral charcoal `#14161B` and soft grey `#F5F6F8` application backgrounds while retaining the navy website promotion treatment.

The exact private source branch, revision, files and approval documents are in owner-only records. Current neutral captures and dated editable SVG compositions exist. The Store listing also has genuine pending-capture plans and clearly empty placeholders: visual and brand approval does not imply Store screenshot, ownership, package, submission or release approval. No Store upload-ready claim is made.

### ZenPlay visual opportunities

Eight individual game icons support a collection identity without forcing every game into an identical screenshot crop. The current Classic Premium source uses Georgia for display, Arial/Helvetica for body, warm paper `#f4efe4`, green `#274e3c` and gold `#92703c`. These are source tokens, not a proposed adamj.link palette replacement.

Real development captures show mobile Sudoku, Mahjong tiles, large-print Solitaire and the Classic desktop table. Accessibility settings can be demonstrated with truthful screenshots rather than an invented badge. Heritage exports are 360×540 WebPs; the delivery record states 652,764 bytes for the full pack and says final visual acceptance is pending. Source originals, duplicate/excluded alternatives and the processing recipe remain preserved. Do not infer approval from generation or processing.

Concurrent ZenPlay work added the ZP05B Sudoku/Word Search visual pass during this audit. The selected Sudoku phone image was updated to that newer local evidence; it remains pending owner visual acceptance. The other game's existing capture dates and development qualifications remain visible. The scoped file count is the initial scan snapshot, not a claim that no newer media has since been created.

### Ember assembly and practical future integration

The current active scene is selected by `tray-xmr/src/workshopScene.json`, not by the older generic `livingCoreManifest.json`. It points into an immutable, hash-addressed approved Amberlit Foundry composition. Accepted layers include architecture, foreground, crystal states, reflections/dust and machinery; a corrected wheel is separately pinned. The existing renderer also binds the validated Squish strips in `public/living-core/v3/` and uses scene geometry, cell/pivot metadata, facing, contact points and bounded activity choices.

The accepted room is **320×144** (20:9), with **32×32** character cells. Shortlisted strips include idle 5 frames, walk 8, tend 6 and rest 1. Raw artwork atlases and the 2,172-pixel-wide reference sheets cannot simply be put in an `<img>` and called an animation. Older v1/v2 scenes and the previous v3 fallback are retained historical resources. Decorative concept atlases do not establish registered or approved equipment.

P05 proposal: a small static-first decorative renderer with the accepted fallback as the initial image; copy only approved scene layers and exact required clip metadata after P02. Keep the native 320×144 scene coordinates, integer pixel scaling and the original character appearance. Offer a bounded idle/curious/tending sequence as an explicitly decorative preview. Reuse the existing renderer's visibility, offscreen, focus and reduced-motion gates in a minimal browser adapter. Do not copy mining, wallet, licensing, progression or telemetry code. The scene must not suggest a real mining session or fabricate earnings. No renderer was implemented in P01.

### Elma assembly and practical future integration

Public `AIIDE/src/components/Elma.tsx` maps six runtime states to **800×100 horizontal strips**, eight **100×100** cells each. Idle uses 2.4 seconds per loop; working/thinking/inspecting/error use 1.6 seconds; success uses 1.2 seconds. The existing CSS uses discrete `steps(frameCount)` movement, pixelated rendering and a reduced-motion still. The original idle GIF has eight encoded frames and 2,690 ms total duration, so its timing is not identical to the runtime loop.

Additional portal/change/image actions use explicit metadata. The inspected image-thinking strip is 1,464×228 with eight 183×228 cells at 6 fps; it must not use the runtime 100-pixel geometry. `.ase` editable sources and multiple reference boards also exist in the remote tree. The sandbox has an experimental generated image and code but no canonical application README; its output is not promoted to approved Elma branding.

P05 proposal: reproduce only the documented idle/working CSS frame treatment with the actual approved strip and a static first-cell poster; start on explicit activation or a bounded interaction, stop offscreen, and expose pause. Preserve geometry, palette, outline and expression. Keep artist/portal concepts opt-in for later curation. No React app runtime or local AI service is needed on adamj.link. No generic AI character should be substituted.

## Established and workshop projects

| Entry | Available resources and quality | Gap or next action |
| --- | --- | --- |
| 404cache / Infinite Curios | Blue infinity-like mark, legacy wordmark card, current-ish automated capture, 20.6 MB legacy GIF | Settle name/wordmark; prefer current capture and curated tool/editorial imagery. GIF is too heavy for a grid. |
| Hex Labs / Hex2 | Existing purple/blue Hex Labs card and tool capture; compressed course illustration; separate HEX 1200×630 social image | Grouping must remain explicit. HEX's colour specimen is not a Hex Labs UI. Legacy 15.3 MB GIF shows different positioning. |
| Font Size Tweak Free | Transparent blue identity, 568×678 UI capture, 557×911 legacy v1 capture, automated website image | Keep Free distinct from Pro orbital branding; do not enlarge the small UI capture into a hero. |
| Automated | Current captured dashboard and richer 1440×1000 local M09 preview | Label local development preview honestly; avoid promoting illustrative or dated metrics as live facts. |
| Get Optimized | Authentic 544×874 cover mockup, 200×321 portfolio thumbnail, automated website view, editable print/PSD resources indexed | Use larger mockup; do not render alternate print covers as current branding. No approved book preview is configured. |
| Virtual Stock Market | Automated website capture and local market/collection illustration families | Local folder is verified against the private stock-market remote. Select specific illustration and naming; concept images are unapproved. |
| Synthtax | Real wordmark and 1436×1138 existing GUI capture | Confirm current interface and prepare a coherent brand capsule; no audio copied. |
| Gregg AI | Native recording-studio startup evidence and small instructional vectors | Private review only; screenshot contains local device information. No approved brand pack. Recording, model and transcript rights unresolved. |
| Pure Scottish | 2000×2000 Canva page exports and newer local owner-review batches | Pages are unpublished; one reviewed sample still contains template quote elements. No public page/cover permission inferred. Canva source/editability and rights need confirmation. |
| Utility Platform | Remote scaffold, provisional SVG favicon, tool registry and extensive product docs | No finished identity, approved screenshots or public origin. Working name still undecided. |
| Offline Knowledge USB | Remote Windows shell/search/checklist implementation; local OfflineOracle starter HTML | Remote source is authoritative for current state; no useful image media found. Final name and safe shell capture needed later. |
| tease | Detailed brand guide, provisional hot-pink direction and seven inspiration PNGs indexed remotely | Inspiration is not approved character art. No creator media retrieved; future UI capture must use harmless synthetic content. |
| Hex Colour Book | Only existing build-queue concept located | Dedicated repository, manuscript, cover, rights and product relation missing. |
| EP_01 / EP_02 / EP_03 | One verified private repository with three nested creative projects | No cover art located; unreleased audio and personal material not copied or played. Owner must select shareable identity/art. |

## Classification and optimisation

“Approved and ready” means explicit existing product-art approval is evidenced and the asset can be considered for curation. It is not approval to publish it in this library. “Suitable candidate” means a useful authentic original with unresolved selection/rights. “Requires optimisation” flags materially oversized media. “Requires owner approval” includes unfinished, private or unapproved work. Superseded art remains recorded and preserved. The Store placeholder is “Unsuitable”; five workshop entries have explicit “Missing” records.

Do not upscale screenshots or raster logos to meet a template size. Keep lossless alpha for tiny pixel art; retain PNG/SVG masters. WebP and AVIF are delivery candidates after comparison at actual display sizes. Replace multi-megabyte GIF delivery with a poster and a short opt-in modern video or exact sprite adapter after approval. Do not convert every file or duplicate the source library into website assets in P01.

## Access and review limits

The gallery is local and contains private source material. Contact-sheet inspection is not legal rights clearance or pixel-by-pixel privacy acceptance. Remote trees expose additional video, `.ase`, SVG, PSD and PDF candidates; these were indexed where relevant, not executed or exhaustively rendered. ClipSift's eight content-recording MP4 candidates range from roughly 7.4 MB to 64.8 MB and were not downloaded or played. Existing public walkthrough links are recorded instead. No other project was built or launched.
