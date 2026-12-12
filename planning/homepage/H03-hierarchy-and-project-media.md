# Homepage hierarchy and project artwork

11 December 2026 · local working website only · no commits, pushes or deployment.

The owner requested a quieter homepage hierarchy, removal of Writing from navigation, Blackvein in place of the homepage's Virtual Stock Market, the original bookshelf book image, a smaller ClipSift section with its YouTube video, and source-aware artwork for the Projects VSM card. The owner explicitly confirmed **Blackvein** after the current game's name was checked.

[Homepage preview](http://127.0.0.1:43818/) · [Projects](http://127.0.0.1:43818/projects) · [Blackvein details](http://127.0.0.1:43818/projects#project/blackvein)

- Writing is removed from all eight shared navbars. The writing/blog and bookshelf content remains on the homepage; secondary pages' main regions are unchanged.
- Building is a compact three-project shelf: Ember, Elma and Blackvein. Character artwork still supports explicit Play. At 1440px, the section measures 359px against the previous 771px (53% shorter); at 390px, 594px against 862px (31% shorter).
- ClipSift uses the existing video thumbnail and a click-to-load **inline** `youtube-nocookie.com` player for the catalogue's existing `yNnWoigpHvA` video. No modal or homepage project capsule is used. Ordinary YouTube links remain usable without JavaScript. Autoplay is off and no YouTube player request occurs before intent. Extra features/setup/source information remains in a native disclosure. The 1440px panel is 349px instead of 511px (32% shorter); at 390px, 513px instead of 870px (41% shorter).
- The bookshelf uses the unchanged original `public/3d-cover-sm.png` (200×321), with its genuine proportions. Get Optimized's Projects capsule is unchanged.
- Added Blackvein to Workshop, with verified development copy based on the current `crypto-game` README, progression direction and brand foundations. Its fictional Cinder economy is not presented as a released crypto-rewards service. No public URL or release was invented. The catalogue now contains **21 projects, 6/8/7**; generated counts and the compact Workshop shelf adapt to the extra entry.
- VSM stays in the established Projects collection. Its new artwork references the current 404cache Collector Command Centre: dark desktop windows, network nodes and collectibles. Search also recognises “404cache” and “404cache stocks”. Its original image files remain intact.

## Artwork

Both new capsules were made with **built-in ImageGen**, from the actual game/brand references, as promotional illustrations rather than screenshots. [Exact prompts, references and saved paths](../../.local/homepage-refinement/artwork/prompts.md) are preserved with the full-resolution PNGs and derivative hashes in `.local/homepage-refinement/`.

- [Blackvein 600×900](../../public/project-library/blackvein/v1/600.webp), plus the 300×450 delivery variant.
- [404cache / VSM 600×900](../../public/project-library/virtual-stock-market/v2-404cache/600.webp), plus the 300×450 delivery variant.

The two new artworks join the nine current app captures on explicit publication hold. They are available for local review; release packaging remains blocked until deliberately cleared. Existing approved artwork is unchanged except the explicitly requested VSM reference change, delivered under a new versioned path.

## Verification and rollback

**157/157 browser checks passed:** 139 homepage, navigation, video mount, keyboard, accessibility, motion, new-card and no-JS checks; 18 extra narrow Projects checks. Homepage review covered 1440, 820, 390 and 320px in dark/light themes. All eight scoped axe scans passed. The inline player URL, dimensions and focus were tested with an intercepted embed document; actual remote video playback was not claimed. Public-feed failures were fixtures in these review captures, not a content change.

All 21 posters load without cropping or horizontal overflow, and seven compact Workshop entries fit the responsive layouts. Generator/shell freshness and syntax checks pass. `git diff --check` passes. Visual evidence and raw results are in `.local/homepage-refinement/evidence/` and the validation JSON files beside it.

The pre-change website is preserved in `.local/homepage-refinement/before.zip`. Previous B/C/D prototype snapshots retain their 109/159/155 file hashes. All original public media files, the other nineteen cover records, all existing motion definitions, backend handlers, source project reference files and secondary main regions are unchanged. Git HEAD is unchanged. Prior release candidates do not represent this revision.

Next: owner visual review of the local homepage and new capsules. No commit, push, merge or deployment was performed.
