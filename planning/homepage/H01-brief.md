# H01 — Homepage design exploration brief

Prepared 11 December 2026 from the accepted Project Library and P07 qualification. **Entry gate satisfied:** the owner explicitly accepted P07 and authorised H01 on 11 December 2026, retaining the documented manual checks as pending. The owner selected [H01 B](H01-prototypes.md) and authorised [H02 integration](H02-integration.md) on 11 December 2026. This brief does not authorise commits, pushes, merges or deployment.

## Objective and visual direction

Make the homepage feel like the front door to the same website as the Project Library. Preserve Adam's identity and authentic work; improve editorial hierarchy and reduce competing panels rather than building another dashboard.

Carry forward the strongest accepted ideas: intact portrait capsules, artwork-led colour, restrained project-specific ambient light, quiet thin separators, Inter headings, small technical labels and readable compact detail surfaces. Keep breathing room between editorial sections and let each section have one clear primary action. The mint identity belongs to the site; project accents belong to the work. Light mode needs deliberate contrast rather than a dark header placed over a light canvas.

## What already exists and should survive

| Homepage area | Preserve / reconsider |
| --- | --- |
| Hero and personal introduction | Identity, location/availability context and direct contact routes: telephone, WhatsApp and email. Reduce simultaneous calls to action if they compete. |
| Online stats/activity | Global views with local fallback, subscribers, video/download/blog/contribution counters, repository log and refresh action. Preserve existing data sources and failure states; present fewer metrics prominently and keep detailed activity secondary. |
| Recently shipped | ClipSift's qualified alpha status, published walkthrough, source and site destinations. Consolidate repeated walkthrough/source links and distinguish a release from a work-in-progress preview. |
| Writing | Local editorial/book entries and the live Infinite Curios/404cache feed, including loading/empty/error states. Give writing its own readable editorial rhythm. |
| Contact | Email routes and the existing form, human-check gate, validation, submission/retry/success states. Keep the interaction accessible; do not change backend/provider configuration as part of visual exploration. |
| Shared shell | Navigation, footer/social/legal destinations, theme persistence, utility controls and the current content routes. Plan shell improvements deliberately and verify every consuming page. |

The current HTML does not render a build queue, although `main.js` retains unused `UPCOMING_PROJECTS`/queue code. Do not treat that unused list as authoritative project metadata or as a feature that must be exposed.

## Reuse contracts

- Use `data/projects.json` as the authority for project names, descriptions, status, actions, accent and media. Homepage curation should be an approved ordered list of stable IDs, not a second set of descriptions or artwork files.
- Reuse `media.cover`/`srcset` with native 2:3 proportions, `media.brand` for compact identity, `media.gallery` only on intent, and project accents through the existing component variables. Link compact previews to `/projects#project/<id>` for the full story.
- Tier means prominence. `discovery` keys classify collections; neither is a release date. Add verified lifecycle/release dates only if “recently shipped” needs chronological ordering. Propose any currently-building subset explicitly; do not infer it from stale homepage strings.
- Import existing typography/spacing/theme tokens and project surface styles. The gallery is reusable with mount/destroy lifecycle; the expanded Projects renderer includes Projects-specific return/layout wiring, so it should not be pasted wholesale into the homepage.
- Register any Elma/Ember surfaces with **one** shared `LivingArtworkController`. Reuse exact assets, configuration, timing and independent enable switches. Keep explicit Play as the default, one active scene, pause/visibility suspension, reduced motion and complete static fallbacks. Start with a restrained cameo or one featured capsule; compare the page with and without motion before choosing placements.
- Adopt the small `public/brand/adamj-mark-64.webp` / `128.webp` header derivatives if that shared shell change is approved. P07 removed a 1.38 MB logo delivery from Projects without changing the original image. Review the existing Font Awesome/CDN cost during H01; avoid replacing infrastructure merely to chase a synthetic score.

## Navigation, footer and clutter

Explore clearer relationships between Home, Projects, Portfolio and Writing, preserving useful destinations. Keep one shared header/footer implementation; the current generator extracts that shell from the homepage, so any H01 shell edit requires regenerating and checking Projects. Carry the Projects light-theme contrast/focus improvements into a separately reviewed shared treatment rather than adding another theme system.

Reduce repeated ClipSift actions, repeated status/technology badges and densely framed information. Use compact project previews where the visitor needs a destination, and fuller capsules where the artwork earns its space. Activity and achievement metrics should reinforce the work rather than compete with every project image. A featured shelf, one strong recently-shipped story and a small currently-building selection are opportunities to compare, not a mandate to put every collection on the homepage.

## Recommended exploration and acceptance process

1. Inventory existing sections, live data and contact states; agree the homepage's primary visitor journey and featured project IDs.
2. Produce two focused layout directions using the accepted tokens and authentic artwork. Compare editorial hierarchy and information density before adding motion or new media.
3. Review complete desktop/tablet/mobile pages in dark/light, with realistic activity/feed content and static fallbacks. Show the relationship to the accepted Projects page.
4. Compare selected Elma/Ember placements with static versions; measure initial media requests, layout shifts and interaction cost. Do not introduce new animation treatments or regenerate artwork by default.
5. Obtain owner visual acceptance of the chosen direction before integration. Preserve the current homepage as a reversible baseline and carry the P07 manual screen-reader/physical-device checklist into the implementation review.

H01 should deliver a concrete design comparison and an integration recommendation. It should not silently replace the homepage, alter Automated workflows or publish a site.
