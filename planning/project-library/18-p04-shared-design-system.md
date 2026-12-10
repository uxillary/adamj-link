# P04 — Integrated library and shared design foundations

10 December 2026 · `redesign/project-library` · **OWNER ACCEPTED in the P05 brief.** The implementation evidence below records P04's completed local work; [P05 prototype evidence](19-p05-living-artwork.md) was followed by [owner-accepted local integration](21-p05-accepted-integration.md).

The owner's unified-design-system amendment extends P04 from a page integration to a practical foundation for the future adamj.link redesign. Accepted B / P03.1 supplies the capsule, lighting, hierarchy and detail treatments. This work does not redesign the homepage or publish the website.

## Review

Open **http://127.0.0.1:43807/projects** for the integrated site. The existing B prototype remains at http://127.0.0.1:43805/; A remains archived unchanged. The local P04 server serves only explicit website assets and public routes, with no directory listings, private provenance, prototype layers or repository access. Restart with `node .local/project-library/p04/serve.cjs` if needed; it also serves a pre-change snapshot on port 43806 for comparison.

Desktop, tablet, mobile and 320px dark/light captures, verification scripts and reports are ignored under `.local/project-library/p04/`. Public integration files are reviewable in the working tree. No other repository was modified.

## Architecture and shared foundations

| File | Responsibility |
| --- | --- |
| `styles/tokens.css` | Existing global light/dark values, unchanged; opt-in typography, widths, spacing, depth, ambient light, focus, motion and project accent conventions |
| `styles/main.css` | Existing shared website styles; imports tokens and removes superseded Projects-only rules while retaining homepage journey rules |
| `styles/project-components.css` | Reusable capsule and detail surfaces, intact cover presentation, project light, selection, action treatments and reduced-motion behaviour |
| `styles/projects.css` | Scoped library composition, shelves, browsing controls, editorial rhythm and responsive detail layouts |
| `data/projects.json` | One authoritative public catalogue for all twenty entries, with 6/8/6 tiers, qualified statuses, public destinations, accents and dimensioned media roles |
| `projects/library.template.html` | Library introduction, controls, archive, closing section and insertion points for the shared shell |
| `scripts/build-project-library.mjs` | Dependency-free static generation from the catalogue/template; `--check` detects stale output and absent assets |
| `projects/index.html` | Generated semantic catalogue, static descriptions/public links and embedded enhancement data |
| `scripts/project-library.js` | B's selection/filter/detail behaviour adapted to the shared data, component classes and existing theme controller |
| `docs/design-system.md` | Principles, tokens, type/layout, component boundaries, media/interaction contracts, themes and future homepage recommendations |

The generator reuses the homepage's actual header, footer and utility markup. Only the active Projects navigation state and the Writing anchor's homepage destination are adjusted. This replaces the old Projects page's abbreviated footer without editing the homepage. `theme.js` / `main.js` continue to own the single theme key, navigation utilities and existing systems. There is no prototype theme controller, new framework, package installation, animation engine or SPA migration.

B's three-column desktop flagships, four-column established collection, six-column workshop and two-column mobile shelves remain. Side captions move below covers at 1250px. Art stays 2:3 with `object-fit: contain`; hover changes surrounding light/depth rather than cover pixels. The 44px detail controls and new motion tokens include a page-scoped reduced-motion rule for inherited theme/link transitions.

The catalogue is fully browsable without JavaScript: cover links lead to static descriptions, technology lists and public destinations. Enhancement hides these duplicate summaries, exposes search/category controls, inserts row-relative details and retains the accepted dedicated hash view. An image failure exposes the project name. Missing public destinations remain explicitly unavailable.

## Media and homepage contract

Forty accepted 300/600px cover WebPs plus two selected authentic brand symbols total **1,109,604 bytes**. All forty covers match the proposed approved hashes; brand files match B's selected exports. No 240px duplicates, private masters, character strips, unapproved screenshots, layers or audio were copied. The site's existing font loading is reused.

Cover, brand, static character and null motion roles are stored beside authoritative project metadata. Future homepage features can select IDs from this catalogue and reuse those exact resources. “Recently shipped” needs verified release dates/structured lifecycle data before implementation. Existing activity and achievement pipelines remain separate and untouched. See the [shared design-system document](../../docs/design-system.md) for concrete consumption examples and recommendations for shared navigation/footer evolution, compact previews, editorial art and later character lifecycles.

## Verification

**105/105 local browser checks pass**, covering 1440, 1024, 390 and 320px layouts; 6/8/6 membership; B column counts; intact decoded art; overflow; keyboard selection/Close/Escape/return focus; category/search/reset/empty states; dedicated views and malformed hashes; theme persistence across pages; no-JavaScript summaries; image failure; and no library JavaScript errors. Dark desktop, tablet and mobile light captures were visually inspected.

After the final shell reuse change, **20/20 additional checks pass**: exact homepage footer/utility markup, current-page navigation and Writing destination, all shared footer links, shell reflow, reduced-motion durations at all four widths, and the normal-motion 3px hover lift/project light. Captures were refreshed, and the final tablet dark page was visually inspected.

The regression subset compares key computed styles and geometry for every DOM element on **seven existing pages**, at **two widths in both themes**: homepage, About, Contact, Privacy, Terms, Site information and 404. All 28 page comparisons match the pre-change snapshot. Random challenge inputs and external responses were held identical; local API requests were stubbed. This verifies rendering consistency, not live contact delivery or backend availability.

**76 of 78 pre-existing website files remain byte-identical.** Only `projects/index.html` and `styles/main.css` changed among those files. The homepage, other page HTML, shared scripts, API handlers and existing assets are unchanged. All forty cover hashes pass. `node --check scripts/project-library.js`, `node scripts/build-project-library.mjs --check` and `git diff --check` pass. No dependencies were installed.

This is local implementation verification, not the broader P07 screen-reader, real-device, contrast/zoom or production performance audit. P04 stopped for owner acceptance, which the owner subsequently gave in the P05 brief. The P04 implementation pass performed no commit, push, merge or deployment.
